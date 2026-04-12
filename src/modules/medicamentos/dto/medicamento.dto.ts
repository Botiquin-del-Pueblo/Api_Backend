import { IsString, IsNumber, IsOptional, MaxLength } from 'class-validator';

export class CreateMedicamentoDto {
  @IsString()
  @MaxLength(50)
  codigo!: string;

  @IsString()
  @MaxLength(150)
  nombre!: string;

  @IsString()
  @MaxLength(150)
  componenteActivo!: string;

  @IsNumber()
  id_categoria!: number;
}

export class UpdateMedicamentoDto {
  @IsOptional()
  @IsString()
  @MaxLength(50)
  codigo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(150)
  nombre?: string;

  @IsOptional()
  @IsString()
  @MaxLength(150)
  componenteActivo?: string;

  @IsOptional()
  @IsNumber()
  id_categoria?: number;
}