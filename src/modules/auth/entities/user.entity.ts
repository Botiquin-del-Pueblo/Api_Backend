import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  BeforeInsert,
  BeforeUpdate,
} from 'typeorm';
import { Rol } from './rol.entity';
import { CentroSalud } from './centro-salud.entity';

@Entity('usuarios')
export class User {
  @PrimaryGeneratedColumn()
  id_user: number;

  @Column({ name: 'id_centro', nullable: true })
  idCentro: number | null;

  @Column({ name: 'nombre_completo', length: 150 })
  nombreCompleto: string;

  @Column({ length: 50, unique: true })
  username: string;

  @Column({ name: 'password_hash', length: 255, select: false })
  passwordHash: string;

  @Column({ type: 'boolean', default: true })
  estado: boolean;

  @ManyToOne(() => Rol)
  @JoinColumn({ name: 'id_role' })
  rol: Rol;

  @ManyToOne(() => CentroSalud, { nullable: true })
  @JoinColumn({ name: 'id_centro' })
  centro: CentroSalud | null;

  @BeforeInsert()
  @BeforeUpdate()
  normalizeUsername() {
    this.username = this.username.toLowerCase().trim();
  }
}
