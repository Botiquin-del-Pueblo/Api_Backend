import { Controller, Post, Body, Get, UseGuards, Req } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Request } from 'express';
import { UsuarioService } from '../services/usuario.service';
import { CrearUsuarioDto } from '../dto/usuario.dto';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';

type RequestWithUser = Request & {
  user: {
    userId: number;
    usuario: string;
    rol: string;
  };
};

@Controller('usuarios')
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  async create(@Body() crearUsuarioDto: CrearUsuarioDto) {
    return this.usuarioService.create(crearUsuarioDto);
  }

  @Get('perfil')
  @UseGuards(AuthGuard('jwt'))
  getPerfil(@Req() req: RequestWithUser) {
    return req.user;
  }
}
