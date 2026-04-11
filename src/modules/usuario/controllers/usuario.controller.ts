import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ForbiddenException,
  Req,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Request } from 'express';
import { UsuarioService } from '../services/usuario.service';
import { CreateUsuarioDto, UpdateUsuarioDto } from '../dto/usuario.dto';

interface AuthUser {
  id_rol: number;
  id_centro: number | null;
}

interface RequestWithUser extends Request {
  user: AuthUser;
}

@Controller('usuarios')
@UseGuards(AuthGuard('jwt'))
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  @Post()
  create(@Body() createDto: CreateUsuarioDto, @Req() req: RequestWithUser) {
    const user = req.user;
    // Solo admin_sistema puede crear usuarios
    if (user.id_rol !== 1) {
      throw new ForbiddenException('No autorizado');
    }
    return this.usuarioService.create(createDto);
  }

  @Get()
  findAll(@Req() req: RequestWithUser) {
    const user = req.user;
    const centroId = user.id_centro;
    const esAdminSistema = user.id_rol === 1;
    return this.usuarioService.findAll(centroId, esAdminSistema);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: RequestWithUser) {
    const user = req.user;
    const usuario = await this.usuarioService.findOne(+id);
    // Admin_centro solo puede ver usuarios de su mismo centro
    if (user.id_rol !== 1 && usuario.idCentro !== user.id_centro) {
      throw new ForbiddenException('No puede ver usuarios de otro centro');
    }
    return usuario;
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateDto: UpdateUsuarioDto,
    @Req() req: RequestWithUser,
  ) {
    const user = req.user;
    if (user.id_rol !== 1) {
      throw new ForbiddenException('Solo admin_sistema puede editar');
    }
    return this.usuarioService.update(+id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Req() req: RequestWithUser) {
    const user = req.user;
    if (user.id_rol !== 1) {
      throw new ForbiddenException('Solo admin_sistema puede eliminar');
    }
    return this.usuarioService.remove(+id);
  }
}
