import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThan } from 'typeorm';
import { Lote } from './entities/lote.entity';
import { InventarioCentro } from './entities/inventario-centro.entity';

@Injectable()
export class LotesCronService {
  private readonly logger = new Logger('MotorAlertas');

  constructor(
    @InjectRepository(Lote)
    private readonly loteRepository: Repository<Lote>,
    @InjectRepository(InventarioCentro)
    private readonly inventarioRepository: Repository<InventarioCentro>,
  ) {}


  @Cron('*/10 * * * * *') 
  async ejecutarRevision() {
    this.logger.log('--- Escaneando inventario y vencimientos ---');

    const fechaLimite = new Date();
    fechaLimite.setDate(fechaLimite.getDate() + 30);

   
    const lotesEnRiesgo = await this.loteRepository.find({
      where: { fecha_vencimiento: LessThan(fechaLimite) }, 
      relations: ['medicamento'],
    });

    lotesEnRiesgo.forEach(lote => {
      this.logger.warn(`ALERTA VENCIMIENTO: ${lote.medicamento?.nombre} vence pronto.`);
    });

   
    const stockBajo = await this.inventarioRepository.find({
      where: { stock_actual: LessThan(10) }
    });

    if (stockBajo.length > 0) {
      this.logger.error(`ALERTA: Se encontraron ${stockBajo.length} registros con stock bajo.`);
    }
  }
}