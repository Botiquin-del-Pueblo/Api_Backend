import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CentroSalud } from './entities/centro-salud.entity';
import { CreateCentroDto } from './dto/create-centro.dto';

@Injectable()
export class CentrosService {
    constructor(
        @InjectRepository(CentroSalud)
        private readonly centroRepository: Repository<CentroSalud>,
    ) { }

    async create(createCentroDto: CreateCentroDto) {
        try {
            const centro = this.centroRepository.create({
                nombre: createCentroDto.nombre,
                esHospitalCentral: createCentroDto.es_hospital_central ?? false,
                direccion: createCentroDto.direccion ?? undefined,
            });
            return await this.centroRepository.save(centro);
        } catch (error) {
            const dbErr = error as { code?: string };
            if (dbErr.code === '23505') {
                throw new BadRequestException('Centro ya existe');
            }
            throw error;
        }
    }
}
