import {
  IsString,
  MinLength,
  MaxLength,
  IsOptional,
  IsInt,
  IsBoolean,
} from 'class-validator';

export class CreateUserDto {
  @IsString()
  @MinLength(3)
  nombreCompleto: string;

  @IsString()
  @MinLength(3)
  @MaxLength(50)
  username: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsOptional()
  @IsBoolean()
  estado?: boolean;

  @IsInt()
  id_role: number;

  @IsOptional()
  @IsInt()
  id_centro?: number | null;
}
