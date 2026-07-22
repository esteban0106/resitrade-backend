import { MetricaId } from '../value-objects/metrica-id.vo';
import { TipoEvento } from '../value-objects/tipo-evento.vo';

export interface EventoTelemetriaProps {
  id: MetricaId;
  tipo: TipoEvento;
  origen: string;
  payload: Record<string, unknown>;
  timestamp: Date;
  usuarioId: string | null;
}

export class EventoTelemetria {
  private readonly props: EventoTelemetriaProps;

  private constructor(props: EventoTelemetriaProps) {
    this.props = props;
  }

  static crear(params: {
    id: MetricaId;
    tipo: TipoEvento;
    origen: string;
    payload: Record<string, unknown>;
    usuarioId?: string;
  }): EventoTelemetria {
    if (!params.origen || params.origen.trim().length === 0) {
      throw new Error('El origen del evento no puede estar vacío');
    }

    return new EventoTelemetria({
      id: params.id,
      tipo: params.tipo,
      origen: params.origen,
      payload: params.payload,
      timestamp: new Date(),
      usuarioId: params.usuarioId ?? null,
    });
  }

  static reconstituir(props: EventoTelemetriaProps): EventoTelemetria {
    return new EventoTelemetria(props);
  }

  get id(): MetricaId {
    return this.props.id;
  }

  get tipo(): TipoEvento {
    return this.props.tipo;
  }

  get origen(): string {
    return this.props.origen;
  }

  get payload(): Record<string, unknown> {
    return { ...this.props.payload };
  }

  get timestamp(): Date {
    return this.props.timestamp;
  }

  get usuarioId(): string | null {
    return this.props.usuarioId;
  }
}
