import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsuarioService } from '../modules/usuario/services/usuario.service';
import { Usuario } from '../modules/usuario/entities/usuario.entity';
import * as bcrypt from 'bcrypt';

type AuthUser = {
  id: number;
  nombre: string;
  usuario: string;
  rol: string;
  activo: boolean;
  fecha_creacion: Date;
};

@Injectable()
export class AuthService {
  constructor(
    private readonly usuarioService: UsuarioService,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(usuario: string, password: string): Promise<AuthUser> {
    const user: Usuario | null =
      await this.usuarioService.findByUsuario(usuario);
    if (user && (await bcrypt.compare(password, user.password))) {
      return {
        id: user.id,
        nombre: user.nombre,
        usuario: user.usuario,
        rol: user.rol,
        activo: user.activo,
        fecha_creacion: user.fecha_creacion,
      };
    }

    throw new UnauthorizedException('Credenciales inválidas');
  }

  async login(usuario: string, password: string) {
    const user = await this.validateUser(usuario, password);
    const payload = { sub: user.id, usuario: user.usuario, rol: user.rol };
    return {
      access_token: this.jwtService.sign(payload),
      user,
    };
  }
}
