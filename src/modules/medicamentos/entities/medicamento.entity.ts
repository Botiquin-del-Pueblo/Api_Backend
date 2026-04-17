import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Categoria } from './categoria.entity';
import { Lote } from '../../lotes/entities/lote.entity';

@Entity('medicamentos')
export class Medicamento {
  @PrimaryGeneratedColumn()
  id_medicamento!: number;

  @Column({ length: 50, unique: true })
  codigo!: string;

  @Column({ length: 150 })
  nombre!: string;

  @Column({ name: 'componente_activo', length: 150 })
  componenteActivo!: string;

  @ManyToOne(() => Categoria)
  @JoinColumn({ name: 'id_categoria' })
  categoria!: Categoria;

  @OneToMany(() => Lote, (lote) => lote.medicamento)
  lotes!: Lote[];
}
