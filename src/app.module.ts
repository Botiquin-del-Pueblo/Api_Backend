import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config'; // Importa ConfigService
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './modules/auth/auth.module';
import { MedicamentosModule } from './modules/medicamentos/medicamentos.module';
import { LotesModule } from './modules/lotes/lotes.module';
import { DespachosModule } from './modules/despachos/despachos.module';
import { DispensacionesModule } from './modules/dispensaciones/dispensaciones.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Hace que el .env esté disponible en todo el proyecto
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
       type: 'postgres',
       host: '127.0.0.1',
       port: 5435,
       username: 'admin',
       password: 'secret123', // Escríbela a mano, sin variables
       database: 'botiquin',
       autoLoadEntities: true,
       synchronize: true, // Mantén esto en true si quieres que TypeORM siga gestionando tus tablas
      }),
    }),
    AuthModule,
    MedicamentosModule,
    LotesModule,
    DespachosModule,
    DispensacionesModule,
  ],
})
export class AppModule { }