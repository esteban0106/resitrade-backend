export interface RegistrarEventoDto {
  tipo: string;
  origen: string;
  payload: Record<string, unknown>;
  usuarioId?: string;
}
