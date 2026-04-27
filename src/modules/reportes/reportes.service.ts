import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Dispensacion } from '../dispensaciones/entities/dispensacion.entity';

@Injectable()
export class ReportesService {
  constructor(
    @InjectRepository(Dispensacion)
    private readonly dispensacionRepository: Repository<Dispensacion>,
  ) {}

  async getConsumoEpidemiologico() {
    return await this.dispensacionRepository.createQueryBuilder('disp')
      // 1. Unimos con detalles (vemos en tu Postman que la relación se llama 'detalles')
      .innerJoin('disp.detalles', 'det')
      // 2. Unimos con medicamento (en tu captura el objeto dentro del detalle es 'medicamento')
      .innerJoin('det.medicamento', 'med') 
      .select([
        'med.nombre AS medicamento',
        'disp.diagnostico AS diagnostico',
        'disp.paciente AS paciente'
      ])
      .addSelect('SUM(det.cantidad)', 'total_entregado')
      .groupBy('med.nombre')
      .addGroupBy('disp.diagnostico')
      .addGroupBy('disp.paciente')
      .getRawMany();
  }
}