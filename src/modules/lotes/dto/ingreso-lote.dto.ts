import {
  IsInt,
  IsPositive,
  IsString,
  Length,
  IsDateString,
  IsOptional,
} from 'class-validator';

export class IngresoLoteDto {
  @IsInt()
  @IsPositive()
  id_medicamento!: number;

  @IsString()
  @Length(1, 60)
  codigo_lote!: string;

  @IsDateString()
  fecha_venecimiento!: string;

  @IsInt()
  @IsPositive()
  stock_actual!: number;

  @IsOptional()
  @IsInt()
  @IsPositive()
  stock_minimo_alerta?: number;

  @IsOptional()
  @IsString()
  @Length(1, 20)
  estado?: string;
}
