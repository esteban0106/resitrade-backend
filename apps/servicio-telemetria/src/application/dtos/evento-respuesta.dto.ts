export interface EventoRespuestaDto {
  id: string;
  tipo: string;
  origen: string;
  payload: Record<string, unknown>;
  timestamp: string;
  usuarioId: string | null;
}
