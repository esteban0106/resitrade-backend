export interface PosicionRespuestaDto {
  activoId: string;
  simbolo: string;
  cantidad: number;
  precioPromedio: number;
  valorTotal: number;
}

export interface PortafolioRespuestaDto {
  id: string;
  usuarioId: string;
  posiciones: PosicionRespuestaDto[];
  valorTotal: number;
  creadoEn: string;
  actualizadoEn: string;
}
