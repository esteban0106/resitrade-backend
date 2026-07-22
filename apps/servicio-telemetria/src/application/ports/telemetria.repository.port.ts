import { EventoTelemetria } from '../../domain/entities/evento-telemetria.entity';
import { MetricaId } from '../../domain/value-objects/metrica-id.vo';

export interface TelemetriaRepositoryPort {
  guardar(evento: EventoTelemetria): Promise<void>;
  buscarPorId(id: MetricaId): Promise<EventoTelemetria | null>;
  buscarPorOrigen(origen: string): Promise<EventoTelemetria[]>;
  buscarPorRango(desde: Date, hasta: Date): Promise<EventoTelemetria[]>;
}

export const TELEMETRIA_REPOSITORY_PORT = Symbol('TelemetriaRepositoryPort');
