import {
  BadRequestException,
  Injectable,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { DataSource } from 'typeorm';
import { CreateDetalleDespachoDto } from './dto/create-despacho.dto';
import { DespachoHospital } from './entities/despacho-hospital.entity';
import { DetalleDespacho } from './entities/detalle-despacho.entity';
import { CentroSalud } from '../auth/entities/centro-salud.entity';
import { User } from '../auth/entities/user.entity';
import { Lote } from '../lotes/entities/lote.entity';
import { InventarioCentro } from '../lotes/entities/inventario-centro.entity';

@Injectable()
export class DespachosService {
  constructor(private readonly dataSource: DataSource) {}

  // =========================
  // CREAR DESPACHO
  // =========================
  async crearDespacho(dto: CreateDetalleDespachoDto) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    let despachoGuardado: DespachoHospital;

    try {
      const hospitalCentral = await queryRunner.manager.findOne(CentroSalud, {
        where: { esHospitalCentral: true },
      });

      if (!hospitalCentral) {
        throw new BadRequestException(
          'No existe un centro configurado como hospital central',
        );
      }

      const despacho = queryRunner.manager.create(DespachoHospital, {
        centro_origen: hospitalCentral,
        estado: 'En Tránsito',
      });

      despachoGuardado = await queryRunner.manager.save(
        DespachoHospital,
        despacho,
      );

      const lote = await queryRunner.manager.findOne(Lote, {
        where: { id_lote: dto.id_lote },
      });

      if (!lote) {
        throw new BadRequestException(
          `Lote no encontrado: ${dto.id_lote}`,
        );
      }

      const centroDestino = await queryRunner.manager.findOne(CentroSalud, {
        where: { id_centro: dto.id_centro_destino },
      });

      if (!centroDestino) {
        throw new BadRequestException(
          `Centro destino no encontrado: ${dto.id_centro_destino}`,
        );
      }

      const inventarioHospital =
        await queryRunner.manager.findOne(InventarioCentro, {
          where: {
            centro: { id_centro: hospitalCentral.id_centro },
            lote: { id_lote: lote.id_lote },
          },
          relations: ['centro', 'lote'],
        });

      if (
        !inventarioHospital ||
        inventarioHospital.stock_actual < dto.cantidad
      ) {
        throw new BadRequestException(
          `Stock insuficiente para el lote ${dto.id_lote}`,
        );
      }

      // descontar stock
      inventarioHospital.stock_actual -= dto.cantidad;
      await queryRunner.manager.save(
        InventarioCentro,
        inventarioHospital,
      );

      // crear detalle
      const detalle = queryRunner.manager.create(DetalleDespacho, {
        despacho: despachoGuardado,
        centro_destino: centroDestino,
        lote,
        cantidad: dto.cantidad,
      });

      await queryRunner.manager.save(DetalleDespacho, detalle);

      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }

    return this.dataSource.manager.findOne(DespachoHospital, {
      where: { id_despacho: despachoGuardado.id_despacho },
      relations: [
        'detalles',
        'centro_origen',
        'detalles.centro_destino',
        'detalles.lote',
      ],
    });
  }

  // =========================
  // RECIBIR DESPACHO
  // =========================
  async recibirDespacho(id: number, user: User) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    let despachoId: number;

    try {
      const despacho = await queryRunner.manager.findOne(
        DespachoHospital,
        {
          where: { id_despacho: id },
          relations: [
            'detalles',
            'detalles.centro_destino',
            'detalles.lote',
            'detalles.lote.medicamento',
          ],
        },
      );

      if (!despacho) {
        throw new NotFoundException(
          `Despacho ${id} no encontrado`,
        );
      }

      despachoId = despacho.id_despacho;

      if (despacho.estado === 'Recibido') {
        throw new BadRequestException(
          'El despacho ya fue recibido anteriormente',
        );
      }

      if (!despacho.detalles?.length) {
        throw new BadRequestException(
          'El despacho no contiene detalles',
        );
      }

      const destinationCenterIds = new Set(
        despacho.detalles.map(
          (d) => d.centro_destino.id_centro,
        ),
      );

      if (
        !user.idCentro ||
        destinationCenterIds.size !== 1 ||
        !destinationCenterIds.has(user.idCentro)
      ) {
        throw new ForbiddenException(
          'Solo el usuario del centro destino puede marcar el despacho como recibido',
        );
      }

      for (const detalle of despacho.detalles) {
        const inventario =
          await queryRunner.manager.findOne(InventarioCentro, {
            where: {
              centro: {
                id_centro:
                  detalle.centro_destino.id_centro,
              },
              lote: { id_lote: detalle.lote.id_lote },
            },
            relations: ['centro', 'lote'],
          });

        if (inventario) {
          inventario.stock_actual += detalle.cantidad;
          await queryRunner.manager.save(
            InventarioCentro,
            inventario,
          );
        } else {
          const nuevo = queryRunner.manager.create(
            InventarioCentro,
            {
              centro: detalle.centro_destino,
              lote: detalle.lote,
              stock_actual: detalle.cantidad,
              stock_minimo_alerta: 0,
              estado: 'activo',
            },
          );

          await queryRunner.manager.save(
            InventarioCentro,
            nuevo,
          );
        }
      }

      despacho.estado = 'Recibido';
      await queryRunner.manager.save(
        DespachoHospital,
        despacho,
      );

      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }

    return this.dataSource.manager.findOne(DespachoHospital, {
      where: { id_despacho: despachoId },
      relations: [
        'detalles',
        'detalles.centro_destino',
        'detalles.lote',
      ],
    });
  }

  // =========================
  // ELIMINAR DESPACHO
  // =========================
  async eliminar(id: number) {
    const despacho = await this.dataSource.manager.findOne(
      DespachoHospital,
      {
        where: { id_despacho: id },
        relations: ['detalles'],
      },
    );

    if (!despacho) {
      throw new NotFoundException('Despacho no encontrado');
    }

    if (despacho.estado === 'Recibido') {
      throw new BadRequestException(
        'No se puede eliminar un despacho recibido',
      );
    }

    // eliminar detalles primero
    if (despacho.detalles?.length) {
      await this.dataSource.manager.delete(
        DetalleDespacho,
        {
          despacho: { id_despacho: id },
        },
      );
    }

    await this.dataSource.manager.delete(DespachoHospital, {
      id_despacho: id,
    });

    return {
      message: 'Despacho eliminado correctamente',
    };
  }
}