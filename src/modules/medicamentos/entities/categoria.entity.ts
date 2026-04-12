import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Medicamento } from './medicamento.entity';

@Entity('categorias')
export class Categoria {
    @PrimaryGeneratedColumn()
    id_categoria!: number;

    @Column({ length: 100, unique: true })
    nombre!: string;

    @Column({ length: 255, nullable: true })
    descripcion!: string;

    @OneToMany(() => Medicamento, (medicamento) => medicamento.categoria)
    medicamentos!: Medicamento[];
}