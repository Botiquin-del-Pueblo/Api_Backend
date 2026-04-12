import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { User } from './user.entity';
import { ValidRoles } from '../interfaces';

@Entity('roles')
export class Rol {
  @PrimaryGeneratedColumn()
  id_role: number;

  @Column({ length: 50, unique: true })
  nombre: ValidRoles;

  @OneToMany(() => User, (user) => user.rol)
  users: User[];
}
