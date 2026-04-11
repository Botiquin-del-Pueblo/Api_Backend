import { PartialType } from '@nestjs/mapped-types';
import { CrearUsuarioDto } from './usuario.dto';
import { IsOptional, IsString, MinLength } from 'class-validator';

export class UpdateUsuarioDto extends PartialType(CrearUsuarioDto) {
  @IsOptional()
  @IsString()
  @MinLength(6)
  password?: string;
}
