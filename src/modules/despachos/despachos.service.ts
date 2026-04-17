import { BadRequestException, Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { CreateDespachoDto } from './dto/create-despacho.dto';
import { DespachoHospital } from './entities/despacho-hospital.entity';
import { DetalleDespacho } from './entities/detalle-despacho.entity';
import { CentroSalud } from '../auth/entities/centro-salud.entity';
import { Lote } from '../lotes/entities/lote.entity';
import { InventarioCentro } from '../lotes/entities/inventario-centro.entity';

@Injectable()
export class DespachosService {
    constructor(private readonly dataSource: DataSource) { }

    async crearDespacho(createDespachoDto: CreateDespachoDto) {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
            const hospitalCentral = await queryRunner.manager.findOne(CentroSalud, {
                where: { esHospitalCentral: true },
            });
            if (!hospitalCentral) {
                throw new BadRequestException('No existe un centro configurado como hospital central');
            }

            const despacho = queryRunner.manager.create(DespachoHospital, {
                centro_origen: hospitalCentral,
                estado: 'En Tránsito',
            });
            const despachoGuardado = await queryRunner.manager.save(DespachoHospital, despacho);

            for (const det of createDespachoDto.detalles) {
                const lote = await queryRunner.manager.findOne(Lote, { where: { id_lote: det.id_lote } });
                if (!lote) throw new BadRequestException(`Lote no encontrado: ${det.id_lote}`);

                const centroDestino = await queryRunner.manager.findOne(CentroSalud, { where: { id_centro: det.id_centro_destino } });
                if (!centroDestino) throw new BadRequestException(`Centro destino no encontrado: ${det.id_centro_destino}`);

                const inventarioHospital = await queryRunner.manager.findOne(InventarioCentro, {
                    where: { centro: { id_centro: hospitalCentral.id_centro }, lote: { id_lote: lote.id_lote } },
                    relations: ['centro', 'lote'],
                });

                if (!inventarioHospital || inventarioHospital.stock_actual < det.cantidad) {
                    throw new BadRequestException(`Stock insuficiente para el lote ${det.id_lote}`);
                }

                inventarioHospital.stock_actual -= det.cantidad;
                await queryRunner.manager.save(InventarioCentro, inventarioHospital);

                const detalle = queryRunner.manager.create(DetalleDespacho, {
                    despacho: despachoGuardado,
                    centro_destino: centroDestino,
                    lote,
                    cantidad: det.cantidad,
                });
                await queryRunner.manager.save(DetalleDespacho, detalle);
            }

            await queryRunner.commitTransaction();

            return queryRunner.manager.findOne(DespachoHospital, {
                where: { id_despacho: despachoGuardado.id_despacho },
                relations: ['detalles', 'centro_origen', 'detalles.centro_destino', 'detalles.lote'],
            });
        } catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }
}
