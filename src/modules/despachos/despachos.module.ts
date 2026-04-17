import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DespachosController } from './despachos.controller';
import { DespachosService } from './despachos.service';
import { DespachoHospital } from './entities/despacho-hospital.entity';
import { DetalleDespacho } from './entities/detalle-despacho.entity';
import { InventarioCentro } from '../lotes/entities/inventario-centro.entity';
import { Lote } from '../lotes/entities/lote.entity';
import { CentroSalud } from '../auth/entities/centro-salud.entity';

@Module({
    imports: [TypeOrmModule.forFeature([DespachoHospital, DetalleDespacho, InventarioCentro, Lote, CentroSalud])],
    controllers: [DespachosController],
    providers: [DespachosService],
})
export class DespachosModule { }
