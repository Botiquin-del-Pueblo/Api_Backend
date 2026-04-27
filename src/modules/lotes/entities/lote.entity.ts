import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Medicamento } from '../../medicamentos/entities/medicamento.entity';

@Entity('lotes')
export class Lote {
  @PrimaryGeneratedColumn()
  id_lote!: number;

  @Column({ name: 'codigo_lote', type: 'varchar', length: 60 })
  codigo_lote!: string;

  @Column({ name: 'fecha_vencimiento', type: 'date' })
  fecha_vencimiento!: Date;

  @ManyToOne(() => Medicamento, { nullable: false })
  @JoinColumn({ name: 'id_medicamento' })
  medicamento!: Medicamento;
}
