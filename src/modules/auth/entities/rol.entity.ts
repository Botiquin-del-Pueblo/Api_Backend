import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { User } from './user.entity';

@Entity('roles')
export class Rol {
  @PrimaryGeneratedColumn()
  id_role: number;

  @Column({ length: 50, unique: true })
  nombre: string; // 'admin_sistema' o 'admin_centro'

  @OneToMany(() => User, (user) => user.rol)
  users: User[];
}
