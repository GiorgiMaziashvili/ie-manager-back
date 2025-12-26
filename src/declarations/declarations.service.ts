import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Declaration } from './entities/declaration.entity';
import { CreateDeclarationDto } from './dto/create-declaration.dto';

@Injectable()
export class DeclarationsService {
  constructor(
    @InjectRepository(Declaration)
    private readonly declRepo: Repository<Declaration>,
  ) {}

  async create(userId: string, dto: CreateDeclarationDto) {
    const decl = this.declRepo.create({
      userId,
      title: dto.title,
      date: dto.date,
      data: dto.data,
    });
    return this.declRepo.save(decl);
  }

  async list(userId: string) {
    return this.declRepo.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async getById(userId: string, id: string) {
    const decl = await this.declRepo.findOne({ where: { id, userId } });
    if (!decl) throw new NotFoundException('Declaration not found');
    return decl;
  }
}
