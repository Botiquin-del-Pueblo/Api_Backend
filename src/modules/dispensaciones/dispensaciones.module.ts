import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DispensacionesController } from './dispensaciones.controller';
import { DispensacionesService } from './dispensaciones.service';
import { Dispensacion } from './entities/dispensacion.entity';
import { DetalleDispensacion } from './entities/detalle-dispensacion.entity';
import { InventarioCentro } from '../lotes/entities/inventario-centro.entity'; // Ruta corregida

@Module({
  imports: [
    // Agregamos InventarioCentro aquí para que el Service pueda usar su Repository
    TypeOrmModule.forFeature([Dispensacion, DetalleDispensacion, InventarioCentro])
  ],
  controllers: [DispensacionesController],
  providers: [DispensacionesService],
})
export class DispensacionesModule {}