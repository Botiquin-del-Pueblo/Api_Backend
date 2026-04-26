import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Dispensacion } from './dispensacion.entity';
import { Medicamento } from '../../medicamentos/entities/medicamento.entity';

@Entity('detalles_dispensacion')
export class DetalleDispensacion {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  cantidad: number;

  @ManyToOne(() => Dispensacion, (dispensacion) => dispensacion.detalles)
  dispensacion: Dispensacion;

  @ManyToOne(() => Medicamento)
  medicamento: Medicamento;
}