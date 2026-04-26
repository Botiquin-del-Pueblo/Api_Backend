import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PacientesService } from './pacientes.service';
import { PacientesController } from './pacientes.controller';
import { Paciente } from './entities/paciente.entity';

@Module({
  imports: [
    // Esto es lo que vincula la Entidad con la Base de Datos
    TypeOrmModule.forFeature([Paciente])
  ],
  controllers: [PacientesController],
  providers: [PacientesService],
  exports: [TypeOrmModule] // Lo exportamos por si otro módulo necesita ver pacientes
})
export class PacientesModule {}