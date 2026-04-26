import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('pacientes')
export class Paciente {
  @PrimaryGeneratedColumn()
  id_paciente: number;

  @Column({ unique: true, nullable: true })
  cedula: string; // Para niños es null, para adultos es única

  @Column()
  nombre_completo: string;

  @Column({ type: 'date' })
  fecha_nacimiento: string;

  @Column()
  genero: string;

  @Column()
  comunidad_barrio: string;

  @Column({ default: true })
  activo: boolean;
}