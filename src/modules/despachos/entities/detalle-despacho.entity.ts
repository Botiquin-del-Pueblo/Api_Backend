import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { DespachoHospital } from './despacho-hospital.entity';
import { CentroSalud } from '../../auth/entities/centro-salud.entity';
import { Lote } from '../../lotes/entities/lote.entity';

@Entity('detalle_despachos')
export class DetalleDespacho {
    @PrimaryGeneratedColumn()
    id_detalle!: number;

    @ManyToOne(() => DespachoHospital, (despacho) => despacho.detalles, { nullable: false })
    @JoinColumn({ name: 'id_despacho' })
    despacho!: DespachoHospital;

    @ManyToOne(() => CentroSalud, { nullable: false })
    @JoinColumn({ name: 'id_centro_destino' })
    centro_destino!: CentroSalud;

    @ManyToOne(() => Lote, { nullable: false })
    @JoinColumn({ name: 'id_lote' })
    lote!: Lote;

    @Column({ type: 'int' })
    cantidad!: number;
}
