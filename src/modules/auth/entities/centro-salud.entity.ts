import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { User } from './user.entity';

@Entity('centros_salud')
export class CentroSalud {
  @PrimaryGeneratedColumn()
  id_centro: number;

  @Column({ length: 150 })
  nombre: string;

  @Column({ name: 'es_hospital_central', type: 'boolean', default: false })
  esHospitalCentral: boolean;

  @Column({ length: 255, nullable: true })
  direccion: string;

  @OneToMany(() => User, (user) => user.centro)
  users: User[];
}
