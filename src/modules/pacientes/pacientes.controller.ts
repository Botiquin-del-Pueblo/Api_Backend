import { Controller, Post, Body, Get, Query } from '@nestjs/common';
import { PacientesService } from './pacientes.service';
import { CreatePacienteDto } from './dto/create-paciente.dto';

@Controller('pacientes')
export class PacientesController {
  constructor(private readonly pacientesService: PacientesService) {}

  @Post()
  create(@Body() createPacienteDto: CreatePacienteDto) {
    return this.pacientesService.create(createPacienteDto);
  }

  @Get('buscar')
  buscarPorCedula(@Query('cedula') cedula: string) {
    return this.pacientesService.findByCedula(cedula);
  }
}