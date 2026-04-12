import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { Rol } from './entities/rol.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { JwtPayload } from './interfaces/jwt-payload.interface';
import { ValidRoles } from './interfaces';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Rol)
    private readonly rolRepository: Repository<Rol>,
    private readonly jwtService: JwtService,
  ) {}

  async create(
    createUserDto: CreateUserDto,
  ): Promise<Omit<User, 'passwordHash'>> {
    try {
      const { password, id_role, id_centro, ...userData } = createUserDto;
      const rol = await this.rolRepository.findOne({ where: { id_role } });
      if (!rol) {
        throw new BadRequestException('Rol no válido');
      }
      if (rol.nombre === ValidRoles.admin_centro && id_centro == null) {
        throw new BadRequestException(
          'El admin_centro requiere un id_centro válido',
        );
      }

      const hashedPassword = bcrypt.hashSync(password, 10);
      const user = this.userRepository.create({
        ...userData,
        idCentro: id_centro ?? null,
        rol,
        passwordHash: hashedPassword,
      });
      const savedUser = await this.userRepository.save(user);
      const safeUser = { ...savedUser } as Omit<User, 'passwordHash'> & {
        passwordHash?: string;
      };
      delete safeUser.passwordHash;
      return safeUser as Omit<User, 'passwordHash'>;
    } catch (error) {
      const dbError = error as { code?: string };
      if (dbError.code === '23505') {
        throw new BadRequestException('El username ya existe');
      }
      if (dbError.code === '23503') {
        throw new BadRequestException('Rol o centro de salud no válido');
      }
      throw error;
    }
  }

  async login(loginUserDto: LoginUserDto) {
    const { username, password } = loginUserDto;
    const user = await this.userRepository.findOne({
      where: { username: username.toLowerCase() },
      relations: ['rol', 'centro'],
      select: [
        'id_user',
        'username',
        'passwordHash',
        'estado',
        'nombreCompleto',
        'idCentro',
        'rol',
        'centro',
      ],
    });
    if (!user) throw new UnauthorizedException('Credenciales inválidas');
    if (!user.estado) throw new UnauthorizedException('Usuario inactivo');
    const isPasswordValid = bcrypt.compareSync(password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciales inválidas');
    }
    if (!user.rol) {
      throw new UnauthorizedException('Usuario sin rol asignado');
    }

    const payload: JwtPayload = {
      id_user: user.id_user,
      username: user.username,
      id_rol: user.rol.id_role,
      id_centro: user.idCentro,
    };
    const token = this.jwtService.sign(payload);

    return {
      token,
      user: {
        id: user.id_user,
        nombreCompleto: user.nombreCompleto,
        username: user.username,
        rol: user.rol.nombre,
        centroId: user.idCentro,
        centroNombre: user.centro?.nombre || null,
      },
    };
  }

  // Opcional: revalidar token
  checkAuthStatus(user: User) {
    if (!user.rol) {
      throw new UnauthorizedException('Usuario sin rol asignado');
    }
    const payload: JwtPayload = {
      id_user: user.id_user,
      username: user.username,
      id_rol: user.rol.id_role,
      id_centro: user.idCentro,
    };
    const token = this.jwtService.sign(payload);
    return { token, user };
  }
}
