import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import { UserId } from '../auth/user-id.decorator';
import { CreateDeclarationDto } from './dto/create-declaration.dto';
import { DeclarationsService } from './declarations.service';

@UseGuards(AuthGuard)
@Controller('declarations')
export class DeclarationsController {
  constructor(private readonly declarations: DeclarationsService) {}

  @Post()
  create(@UserId() userId: string, @Body() dto: CreateDeclarationDto) {
    return this.declarations.create(userId, dto);
  }

  @Get()
  list(@UserId() userId: string) {
    return this.declarations.list(userId);
  }

  @Get(':id')
  get(@UserId() userId: string, @Param('id') id: string) {
    return this.declarations.getById(userId, id);
  }
}
