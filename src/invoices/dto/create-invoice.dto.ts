import { Type } from 'class-transformer';
import { IsArray, IsDateString, IsInt, IsOptional, IsString, ValidateNested } from 'class-validator';

class LineItemDto {
  @IsString()
  description!: string;

  @IsString()
  unitPrice!: string;

  @IsInt()
  quantity!: number;

  @IsString()
  lineTotal!: string;
}

export class CreateInvoiceDto {
  @IsString()
  invoiceNumber!: string;

  @IsDateString()
  issueDate!: string;

  @IsString()
  customerName!: string;

  @IsOptional()
  @IsString()
  customerEmail?: string;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsString()
  total!: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => LineItemDto)
  lineItems!: LineItemDto[];
}
