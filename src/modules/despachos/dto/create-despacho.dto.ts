import { IsInt, Min } from 'class-validator';

export class CreateDetalleDespachoDto {

  @IsInt()
  @Min(1)
  id_despacho: number;

  @IsInt()
  @Min(1)
  id_centro_destino: number;

  @IsInt()
  @Min(1)
  id_lote: number;

  @IsInt()
  @Min(1)
  cantidad: number;
}