import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Dispensacion } from './entities/dispensacion.entity';
import { DetalleDispensacion } from './entities/detalle-dispensacion.entity';
import { InventarioCentro } from '../lotes/entities/inventario-centro.entity';

@Injectable()
export class DispensacionesService {
  constructor(
    @InjectRepository(Dispensacion)
    private dispensacionRepo: Repository<Dispensacion>,

    @InjectRepository(DetalleDispensacion)
    private detalleRepo: Repository<DetalleDispensacion>,

    @InjectRepository(InventarioCentro)
    private inventarioRepo: Repository<InventarioCentro>,

    private dataSource: DataSource,
  ) {}

  async create(data: any) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const nuevaDispensacion = this.dispensacionRepo.create({
        paciente: data.paciente,
        diagnostico: data.diagnostico,
        id_centro: data.id_centro,
      });
      const dispensacionGuardada = await queryRunner.manager.save(nuevaDispensacion);

      for (const item of data.medicamentos) {
        const inventario = await queryRunner.manager.findOne(InventarioCentro, {
          where: {
            centro: { id_centro: data.id_centro },
            lote: { medicamento: { id_medicamento: item.medicamentoId } },
          },
          relations: ['centro', 'lote', 'lote.medicamento'],
        });

        if (!inventario) {
          throw new NotFoundException(`No se encontró inventario para el medicamento ID ${item.medicamentoId} en el centro ${data.id_centro}`);
        }

        if (inventario.stock_actual < item.cantidad) {
          throw new BadRequestException(`Stock insuficiente para: ${inventario.lote.medicamento.nombre}`);
        }

        inventario.stock_actual -= item.cantidad;
        await queryRunner.manager.save(InventarioCentro, inventario);

        const detalle = this.detalleRepo.create({
          cantidad: item.cantidad,
          dispensacion: dispensacionGuardada,
          medicamento: inventario.lote.medicamento,
        });
        await queryRunner.manager.save(detalle);
      }

      await queryRunner.commitTransaction();
      return { message: 'Dispensación exitosa', id: dispensacionGuardada.id };

    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  async findAll() {
    return await this.dispensacionRepo.find({
      relations: ['detalles', 'detalles.medicamento'],
      order: { id: 'DESC' },
    });
  }

  async findOne(id: number) {
    const dispensacion = await this.dispensacionRepo.findOne({
      where: { id },
      relations: ['detalles', 'detalles.medicamento'],
    });

    if (!dispensacion) {
      throw new NotFoundException(`La dispensación con ID ${id} no existe`);
    }

    return dispensacion;
  }

  async update(id: number, updateData: any) {
    const dispensacion = await this.findOne(id);
    const actualizada = Object.assign(dispensacion, updateData);
    return await this.dispensacionRepo.save(actualizada);
  }

  async remove(id: number) {
    const dispensacion = await this.findOne(id);
    await this.dispensacionRepo.remove(dispensacion);
    return { message: `La dispensación con ID ${id} ha sido eliminada` };
  }
}