import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { Usuario } from '../modules/usuario/entities/usuario.entity';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Usuario)
    private usuarioRepository: Repository<Usuario>,
    private jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto) {
    const { username, password } = loginDto;
    const usuario = await this.usuarioRepository.findOne({
      where: { username },
      relations: ['rol', 'centro'],
    });
    if (!usuario) throw new UnauthorizedException('Credenciales inválidas');
    if (!usuario.estado) throw new UnauthorizedException('Usuario inactivo');

    const valid = await bcrypt.compare(password, usuario.passwordHash);
    if (!valid) throw new UnauthorizedException('Credenciales inválidas');

    const payload = {
      sub: usuario.id_user,
      username: usuario.username,
      id_rol: usuario.rol.id_role,
      id_centro: usuario.idCentro,
      rol_nombre: usuario.rol.nombre,
    };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: usuario.id_user,
        nombreCompleto: usuario.nombreCompleto,
        username: usuario.username,
        rol: usuario.rol.nombre,
        centroId: usuario.idCentro,
        centroNombre: usuario.centro?.nombre || null,
      },
    };
  }
}
