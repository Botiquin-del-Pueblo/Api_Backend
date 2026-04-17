import { BadRequestException, Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { CentroSalud } from '../auth/entities/centro-salud.entity';
import { Medicamento } from '../medicamentos/entities/medicamento.entity';
import { IngresoLoteDto } from './dto';
import { InventarioCentro } from './entities/inventario-centro.entity';
import { Lote } from './entities/lote.entity';

@Injectable()
export class LotesService {
  constructor(private readonly dataSource: DataSource) {}

  async ingresoInicial(ingresoLoteDto: IngresoLoteDto) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const medicamento = await queryRunner.manager.findOne(Medicamento, {
        where: { id_medicamento: ingresoLoteDto.id_medicamento },
      });

      if (!medicamento) {
        throw new BadRequestException('Medicamento no encontrado');
      }

      const hospitalCentral = await queryRunner.manager.findOne(CentroSalud, {
        where: { esHospitalCentral: true },
      });

      if (!hospitalCentral) {
        throw new BadRequestException(
          'No existe un centro configurado como hospital central',
        );
      }

      const lote = queryRunner.manager.create(Lote, {
        codigo_lote: ingresoLoteDto.codigo_lote,
        fecha_venecimiento: new Date(ingresoLoteDto.fecha_venecimiento),
        medicamento,
      });
      const loteGuardado = await queryRunner.manager.save(Lote, lote);

      let inventario = await queryRunner.manager.findOne(InventarioCentro, {
        where: {
          centro: { id_centro: hospitalCentral.id_centro },
          lote: { id_lote: loteGuardado.id_lote },
        },
        relations: ['centro', 'lote'],
      });

      if (inventario) {
        inventario.stock_actual += ingresoLoteDto.stock_actual;
        if (ingresoLoteDto.stock_minimo_alerta != null) {
          inventario.stock_minimo_alerta = ingresoLoteDto.stock_minimo_alerta;
        }
        if (ingresoLoteDto.estado) {
          inventario.estado = ingresoLoteDto.estado;
        }
      } else {
        inventario = queryRunner.manager.create(InventarioCentro, {
          centro: hospitalCentral,
          lote: loteGuardado,
          stock_actual: ingresoLoteDto.stock_actual,
          stock_minimo_alerta: ingresoLoteDto.stock_minimo_alerta ?? 0,
          estado: ingresoLoteDto.estado ?? 'activo',
        });
      }

      const inventarioGuardado = await queryRunner.manager.save(
        InventarioCentro,
        inventario,
      );

      await queryRunner.commitTransaction();

      return {
        message: 'Ingreso inicial de lote registrado correctamente',
        lote: loteGuardado,
        inventario: inventarioGuardado,
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }
}
