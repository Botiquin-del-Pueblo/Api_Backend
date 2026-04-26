import { Body, Controller, Post, Patch, Param ,Delete } from '@nestjs/common';
import { Auth } from '../auth/decorators/auth.decorator';
import { GetUser } from '../auth/decorators/get-user.decorator';
import { User } from '../auth/entities/user.entity';
import { CreateDetalleDespachoDto } from './dto/create-despacho.dto';
import { DespachosService } from './despachos.service';

@Controller('despachos')
export class DespachosController {

  constructor(private readonly despachosService: DespachosService) {}

  @Post()
  @Auth()
  crearDespacho(@Body() dto: CreateDetalleDespachoDto) {
    return this.despachosService.crearDespacho(dto);
  }

  @Patch(':id')
  @Auth()
  recibirDespacho(
    @Param('id') id: string,
    @GetUser() user: User
  ) {
    return this.despachosService.recibirDespacho(+id, user);
  }
  @Delete(':id')
   @Auth()
   eliminar(@Param('id') id: string) {
  return this.despachosService.eliminar(+id);
}
}