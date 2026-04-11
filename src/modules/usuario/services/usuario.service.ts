import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Usuario } from '../entities/usuario.entity';
import { Rol } from '../entities/rol.entity';
import { CreateUsuarioDto, UpdateUsuarioDto } from '../dto/usuario.dto';

@Injectable()
export class UsuarioService {
  constructor(
    @InjectRepository(Usuario)
    private usuarioRepository: Repository<Usuario>,
  ) {}

  // Crear usuario (solo admin_sistema puede usar esto)
  async create(createDto: CreateUsuarioDto): Promise<Usuario> {
    // Verificar si el username ya existe
    const existe = await this.usuarioRepository.findOneBy({
      username: createDto.username,
    });
    if (existe) throw new ConflictException('El nombre de usuario ya existe');

    const hashedPassword = await bcrypt.hash(createDto.password, 10);
    const nuevo = this.usuarioRepository.create({
      nombreCompleto: createDto.nombreCompleto,
      username: createDto.username,
      passwordHash: hashedPassword,
      estado: createDto.estado ?? true,
      idCentro: createDto.id_centro ?? null,
      rol: { id_role: createDto.id_role } as Rol,
    });
    return this.usuarioRepository.save(nuevo);
  }

  // Listar todos (admin_sistema ve todos; admin_centro solo los de su centro)
  async findAll(
    centroId?: number | null,
    esAdminSistema?: boolean,
  ): Promise<Usuario[]> {
    const query = this.usuarioRepository
      .createQueryBuilder('usuario')
      .leftJoinAndSelect('usuario.rol', 'rol')
      .leftJoinAndSelect('usuario.centro', 'centro');

    if (!esAdminSistema && centroId) {
      query.where('usuario.idCentro = :centroId', { centroId });
    }
    return query.getMany();
  }

  // Obtener un usuario por ID
  async findOne(id: number): Promise<Usuario> {
    const usuario = await this.usuarioRepository.findOne({
      where: { id_user: id },
      relations: ['rol', 'centro'],
    });
    if (!usuario) throw new NotFoundException('Usuario no encontrado');
    return usuario;
  }

  // Actualizar usuario
  async update(id: number, updateDto: UpdateUsuarioDto): Promise<Usuario> {
    const usuario = await this.findOne(id);
    const { password, id_role, id_centro, ...rest } = updateDto;

    if (password) {
      usuario.passwordHash = await bcrypt.hash(password, 10);
    }

    Object.assign(usuario, rest);

    if (id_role !== undefined) {
      usuario.rol = { id_role } as Rol;
    }

    if (id_centro !== undefined) {
      usuario.idCentro = id_centro;
    }

    return this.usuarioRepository.save(usuario);
  }

  // Eliminar usuario (soft delete o físico)
  async remove(id: number): Promise<void> {
    const result = await this.usuarioRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Usuario no encontrado');
    }
  }
}
