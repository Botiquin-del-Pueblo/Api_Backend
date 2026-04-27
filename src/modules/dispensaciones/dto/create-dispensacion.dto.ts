import { IsArray, IsInt, IsString, IsUUID, Min, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateDispensacionDto {
  @IsUUID()
  pacienteId: string;

  @IsString()
  diagnostico: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DetalleDispensacionDto)
  detalles: DetalleDispensacionDto[];
}

class DetalleDispensacionDto {
  @IsUUID()
  loteId: string;

  @IsInt()
  @Min(1)
  cantidad: number;
}