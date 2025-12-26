import { IsDateString, IsObject, IsString } from 'class-validator';

export class CreateDeclarationDto {
  @IsString()
  title!: string;

  @IsDateString()
  date!: string;

  @IsObject()
  data!: Record<string, any>;
}
