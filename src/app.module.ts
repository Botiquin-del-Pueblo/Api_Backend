import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './modules/auth/auth.module';
import { MedicamentosModule } from './modules/medicamentos/medicamentos.module';
import { LotesModule } from './modules/lotes/lotes.module';
import { DespachosModule } from './modules/despachos/despachos.module';
import { DispensacionesModule } from './modules/dispensaciones/dispensaciones.module';
import { PacientesModule } from './modules/pacientes/pacientes.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
       type: 'postgres',
       host: '127.0.0.1',
       port: 5435,
       username: 'admin',
       password: 'secret123', 
       database: 'botiquin',
       autoLoadEntities: true,
       synchronize: true, 
      }),
    }),
    AuthModule,
    MedicamentosModule,
    LotesModule,
    DespachosModule,
    DispensacionesModule,
    PacientesModule,
  ],
})
export class AppModule { }