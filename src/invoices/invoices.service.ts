import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { Invoice } from './entities/invoice.entity';
import { InvoiceLineItem } from './entities/invoice-line-item.entity';

@Injectable()
export class InvoicesService {
  constructor(
    @InjectRepository(Invoice) private invRepo: Repository<Invoice>,
    @InjectRepository(InvoiceLineItem) private liRepo: Repository<InvoiceLineItem>,
  ) {}

  async create(userId: string, dto: CreateInvoiceDto) {
    const inv = this.invRepo.create({
      userId,
      invoiceNumber: dto.invoiceNumber,
      issueDate: dto.issueDate,
      customerName: dto.customerName,
      customerEmail: dto.customerEmail ?? null,
      currency: dto.currency ?? 'USD',
      total: dto.total,
      lineItems: dto.lineItems.map((li) =>
        this.liRepo.create({
          description: li.description,
          unitPrice: li.unitPrice,
          quantity: li.quantity,
          lineTotal: li.lineTotal,
        }),
      ),
    });

    return this.invRepo.save(inv);
  }

  async list(userId: string) {
    return this.invRepo.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async get(userId: string, id: string) {
    const inv = await this.invRepo.findOne({ where: { id, userId } });
    if (!inv) throw new NotFoundException();
    return inv;
  }
}
