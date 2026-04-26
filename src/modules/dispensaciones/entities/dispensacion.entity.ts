import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { DetalleDispensacion } from './detalle-dispensacion.entity';

@Entity('dispensaciones')
export class Dispensacion {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  paciente: string; // O una relación ManyToOne si tienes tabla de pacientes

  @Column({ type: 'text' })
  diagnostico: string;

  @Column()
  id_centro: number; // Esto es clave para la validación que pide tu tarjeta

  @CreateDateColumn()
  fecha: Date;

  @OneToMany(() => DetalleDispensacion, (detalle) => detalle.dispensacion, { cascade: true })
  detalles: DetalleDispensacion[];
}