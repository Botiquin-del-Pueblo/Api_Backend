// src/modules/usuario/dto/usuario.dto.ts
export class CreateUsuarioDto {
  nombreCompleto: string;
  username: string;
  password: string; // texto plano, se hashea en el servicio
  estado?: boolean;
  id_role: number;
  id_centro?: number | null; // null para admin_sistema
}

export class UpdateUsuarioDto {
  nombreCompleto?: string;
  username?: string;
  password?: string;
  estado?: boolean;
  id_role?: number;
  id_centro?: number | null;
}
