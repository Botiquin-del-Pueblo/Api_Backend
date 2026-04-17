import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { CentroSalud } from '../../auth/entities/centro-salud.entity';
import { Lote } from './lote.entity';

@Entity('inventario_centros')
export class InventarioCentro {
  @PrimaryGeneratedColumn()
  id_inventario!: number;

  @ManyToOne(() => CentroSalud, { nullable: false })
  @JoinColumn({ name: 'id_centro' })
  centro!: CentroSalud;

  @ManyToOne(() => Lote, { nullable: false })
  @JoinColumn({ name: 'id_lote' })
  lote!: Lote;

  @Column({ name: 'stock_actual', type: 'int', default: 0 })
  stock_actual!: number;

  @Column({ name: 'stock_minimo_alerta', type: 'int', default: 0 })
  stock_minimo_alerta!: number;

  @Column({ name: 'estado', type: 'varchar', length: 20, default: 'activo' })
  estado!: string;
}
