import { ConsultarPortafolioDto } from '../dtos/consultar-portafolio.dto';
import { PortafolioRespuestaDto } from '../dtos/portafolio-respuesta.dto';
import { PortafolioRepositoryPort } from '../ports/portafolio.repository.port';

export class ConsultarPortafolioUseCase {
  constructor(
    private readonly portafolioRepository: PortafolioRepositoryPort,
  ) {}

  async ejecutar(
    dto: ConsultarPortafolioDto,
  ): Promise<PortafolioRespuestaDto | null> {
    const portafolio = await this.portafolioRepository.buscarPorUsuario(
      dto.usuarioId,
    );

    if (!portafolio) {
      return null;
    }

    return {
      id: portafolio.id.getValue(),
      usuarioId: portafolio.usuarioId,
      posiciones: portafolio.posiciones.map((posicion) => ({
        activoId: posicion.activoId.getValue(),
        simbolo: posicion.simbolo,
        cantidad: posicion.cantidad,
        precioPromedio: posicion.precioPromedio,
        valorTotal: posicion.getValorTotal(),
      })),
      valorTotal: portafolio.getValorTotal(),
      creadoEn: portafolio.creadoEn.toISOString(),
      actualizadoEn: portafolio.actualizadoEn.toISOString(),
    };
  }
}
