import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config'; // ← Importar ConfigModule
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { User } from './entities/user.entity';
import { Rol } from './entities/rol.entity';
import { CentroSalud } from './entities/centro-salud.entity';
import { JwtStrategy } from './strategies/jwt.strategy';
import { UserRoleGuard } from './guards';
import { CentrosController } from './centros.controller';
import { CentrosService } from './centros.service';

@Module({
  controllers: [AuthController, CentrosController],
  providers: [AuthService, JwtStrategy, UserRoleGuard, CentrosService],
  imports: [
    TypeOrmModule.forFeature([User, Rol, CentroSalud]),
    PassportModule.register({ defaultStrategy: 'jwt', session: false }),
    ConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get('JWT_SECRET'),
        signOptions: { expiresIn: '8h' },
      }),
    }),
  ],
  exports: [
    TypeOrmModule,
    JwtStrategy,
    PassportModule,
    JwtModule,
    UserRoleGuard,
  ],
})
export class AuthModule { }
