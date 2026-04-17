import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { CentroSalud } from '../../auth/entities/centro-salud.entity';
import { DetalleDespacho } from './detalle-despacho.entity';

@Entity('despachos_hospital')
export class DespachoHospital {
    @PrimaryGeneratedColumn()
    id_despacho!: number;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    fecha!: Date;

    @Column({ type: 'varchar', length: 50, default: 'En Tránsito' })
    estado!: string;

    @ManyToOne(() => CentroSalud, { nullable: false })
    @JoinColumn({ name: 'id_centro_origen' })
    centro_origen!: CentroSalud;

    @OneToMany(() => DetalleDespacho, (detalle) => detalle.despacho, { cascade: true })
    detalles?: DetalleDespacho[];
}
