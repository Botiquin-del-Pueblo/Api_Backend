import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Usuario } from '../entities/usuario.entity';
import { CrearUsuarioDto } from '../dto/usuario.dto';

@Injectable()
export class UsuarioService {
  constructor(
    @InjectRepository(Usuario)
    private usuarioRepository: Repository<Usuario>,
  ) {}

  async create(crearUsuarioDto: CrearUsuarioDto): Promise<Usuario> {
    if (!crearUsuarioDto) {
      throw new BadRequestException('El body de la solicitud es requerido');
    }

    if (!crearUsuarioDto.password) {
      throw new BadRequestException('El campo "password" es requerido');
    }

    const hashedPassword = await bcrypt.hash(crearUsuarioDto.password, 10);
    const nuevoUsuario = this.usuarioRepository.create({
      ...crearUsuarioDto,
      password: hashedPassword,
    });
    return this.usuarioRepository.save(nuevoUsuario);
  }

  async findByUsuario(usuario: string): Promise<Usuario | null> {
    return this.usuarioRepository.findOne({ where: { usuario } });
  }
}
