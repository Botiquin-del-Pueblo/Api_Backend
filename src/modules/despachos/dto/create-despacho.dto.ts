export class CreateDetalleDespachoDto {
    id_lote!: number;
    id_centro_destino!: number;
    cantidad!: number;
}

export class CreateDespachoDto {
    detalles!: CreateDetalleDespachoDto[];
}
