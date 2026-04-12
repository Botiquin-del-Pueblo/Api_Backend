export interface JwtPayload {
  id_user: number;
  username: string;
  id_rol: number;
  id_centro: number | null;
}
