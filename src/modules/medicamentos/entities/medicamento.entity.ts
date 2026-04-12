import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Categoria } from './categoria.entity';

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
}