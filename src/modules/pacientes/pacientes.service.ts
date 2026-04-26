import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Paciente } from './entities/paciente.entity';
import { CreatePacienteDto } from './dto/create-paciente.dto';

@Injectable()
export class PacientesService {
  constructor(
    @InjectRepository(Paciente)
    private readonly pacienteRepository: Repository<Paciente>,
  ) {}

  async create(createPacienteDto: CreatePacienteDto) {
    const nuevoPaciente = this.pacienteRepository.create(createPacienteDto);
    return await this.pacienteRepository.save(nuevoPaciente);
  }

  async findByCedula(cedula: string) {
    return await this.pacienteRepository.findOne({ where: { cedula } });
  }
}