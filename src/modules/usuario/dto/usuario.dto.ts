export class CrearUsuarioDto {
  nombre: string;
  usuario: string;
  password: string;
  rol?: 'admin' | 'doctor'; // opcional, por defecto 'doctor'
}
