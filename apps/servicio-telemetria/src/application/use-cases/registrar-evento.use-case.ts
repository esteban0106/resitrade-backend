import { EventoTelemetria } from '../../domain/entities/evento-telemetria.entity';
import { MetricaId } from '../../domain/value-objects/metrica-id.vo';
import { TipoEvento } from '../../domain/value-objects/tipo-evento.vo';
import { RegistrarEventoDto } from '../dtos/registrar-evento.dto';
import { EventoRespuestaDto } from '../dtos/evento-respuesta.dto';
import { TelemetriaRepositoryPort } from '../ports/telemetria.repository.port';

export class RegistrarEventoUseCase {
  constructor(
    private readonly telemetriaRepository: TelemetriaRepositoryPort,
  ) {}

  async ejecutar(dto: RegistrarEventoDto): Promise<EventoRespuestaDto> {
    const evento = EventoTelemetria.crear({
      id: MetricaId.create(crypto.randomUUID()),
      tipo: TipoEvento.from(dto.tipo),
      origen: dto.origen,
      payload: dto.payload,
      usuarioId: dto.usuarioId,
    });

    await this.telemetriaRepository.guardar(evento);

    return {
      id: evento.id.getValue(),
      tipo: evento.tipo.getValue(),
      origen: evento.origen,
      payload: evento.payload,
      timestamp: evento.timestamp.toISOString(),
      usuarioId: evento.usuarioId,
    };
  }
}
