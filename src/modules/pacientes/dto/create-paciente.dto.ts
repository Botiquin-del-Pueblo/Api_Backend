import { IsString, IsOptional, IsNotEmpty, IsDateString, IsEnum } from 'class-validator';

export class CreatePacienteDto {
  @IsString()
  @IsOptional()
  cedula?: string;

  @IsString()
  @IsNotEmpty({ message: 'El nombre completo es obligatorio' })
  nombre_completo: string;

  @IsDateString({}, { message: 'La fecha de nacimiento debe ser una fecha válida' })
  fecha_nacimiento: string;

  @IsEnum(['M', 'F', 'Otro'], { message: 'El género debe ser M, F u Otro' })
  genero: string;

  @IsString()
  @IsNotEmpty({ message: 'La comunidad o barrio es obligatoria' })
  comunidad_barrio: string;
}