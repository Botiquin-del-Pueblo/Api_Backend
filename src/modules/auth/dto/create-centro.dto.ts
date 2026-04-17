import { IsString, IsOptional, IsBoolean, MaxLength } from 'class-validator';

export class CreateCentroDto {
    @IsString()
    @MaxLength(150)
    nombre!: string;

    @IsOptional()
    @IsBoolean()
    es_hospital_central?: boolean;

    @IsOptional()
    @IsString()
    @MaxLength(255)
    direccion?: string;
}
