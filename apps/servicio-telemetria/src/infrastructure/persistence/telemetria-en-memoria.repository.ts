import { Injectable } from '@nestjs/common';
import { EventoTelemetria } from '../../domain/entities/evento-telemetria.entity';
import { MetricaId } from '../../domain/value-objects/metrica-id.vo';
import { TelemetriaRepositoryPort } from '../../application/ports/telemetria.repository.port';

@Injectable()
export class TelemetriaEnMemoriaRepository implements TelemetriaRepositoryPort {
  private readonly eventos: Map<string, EventoTelemetria> = new Map();

  guardar(evento: EventoTelemetria): Promise<void> {
    this.eventos.set(evento.id.getValue(), evento);
    return Promise.resolve();
  }

  buscarPorId(id: MetricaId): Promise<EventoTelemetria | null> {
    return Promise.resolve(this.eventos.get(id.getValue()) ?? null);
  }

  buscarPorOrigen(origen: string): Promise<EventoTelemetria[]> {
    const resultado = Array.from(this.eventos.values()).filter(
      (evento) => evento.origen === origen,
    );
    return Promise.resolve(resultado);
  }

  buscarPorRango(desde: Date, hasta: Date): Promise<EventoTelemetria[]> {
    const resultado = Array.from(this.eventos.values()).filter(
      (evento) => evento.timestamp >= desde && evento.timestamp <= hasta,
    );
    return Promise.resolve(resultado);
  }
}
