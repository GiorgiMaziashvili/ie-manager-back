import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import { UserId } from '../auth/user-id.decorator';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { InvoicesService } from './invoices.service';

@UseGuards(AuthGuard)
@Controller('invoices')
export class InvoicesController {
  constructor(private readonly invoices: InvoicesService) {}

  @Post()
  create(@UserId() userId: string, @Body() dto: CreateInvoiceDto) {
    return this.invoices.create(userId, dto);
  }

  @Get()
  list(@UserId() userId: string) {
    return this.invoices.list(userId);
  }

  @Get(':id')
  get(@UserId() userId: string, @Param('id') id: string) {
    return this.invoices.get(userId, id);
  }
}
