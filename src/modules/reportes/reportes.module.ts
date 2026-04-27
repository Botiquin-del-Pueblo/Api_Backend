import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportesController } from './reportes.controller';
import { ReportesService } from './reportes.service';
import { Dispensacion } from '../dispensaciones/entities/dispensacion.entity'; 
import { DetalleDispensacion } from '../dispensaciones/entities/detalle-dispensacion.entity';

import { AuthModule } from '../auth/auth.module'; 

@Module({
  imports: [
    TypeOrmModule.forFeature([Dispensacion, DetalleDispensacion]),
    AuthModule, 
  ],
  controllers: [ReportesController],
  providers: [ReportesService],
})
export class ReportesModule {}