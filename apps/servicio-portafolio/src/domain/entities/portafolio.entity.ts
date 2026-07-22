import { PortafolioId } from '../value-objects/portafolio-id.vo';
import { Posicion } from './posicion.entity';

export interface PortafolioProps {
  id: PortafolioId;
  usuarioId: string;
  posiciones: Posicion[];
  creadoEn: Date;
  actualizadoEn: Date;
}

export class Portafolio {
  private readonly props: PortafolioProps;

  private constructor(props: PortafolioProps) {
    this.props = props;
  }

  static crear(params: { id: PortafolioId; usuarioId: string }): Portafolio {
    if (!params.usuarioId || params.usuarioId.trim().length === 0) {
      throw new Error('El usuarioId no puede estar vacío');
    }

    const ahora = new Date();
    return new Portafolio({
      id: params.id,
      usuarioId: params.usuarioId,
      posiciones: [],
      creadoEn: ahora,
      actualizadoEn: ahora,
    });
  }

  static reconstituir(props: PortafolioProps): Portafolio {
    return new Portafolio(props);
  }

  get id(): PortafolioId {
    return this.props.id;
  }

  get usuarioId(): string {
    return this.props.usuarioId;
  }

  get posiciones(): ReadonlyArray<Posicion> {
    return this.props.posiciones;
  }

  get creadoEn(): Date {
    return this.props.creadoEn;
  }

  get actualizadoEn(): Date {
    return this.props.actualizadoEn;
  }

  agregarPosicion(posicion: Posicion): void {
    const existente = this.props.posiciones.find(
      (p) => p.simbolo === posicion.simbolo,
    );
    if (existente) {
      existente.agregarCantidad(posicion.cantidad, posicion.precioPromedio);
    } else {
      this.props.posiciones.push(posicion);
    }
    this.props.actualizadoEn = new Date();
  }

  getValorTotal(): number {
    return this.props.posiciones.reduce(
      (total, posicion) => total + posicion.getValorTotal(),
      0,
    );
  }

  buscarPosicionPorSimbolo(simbolo: string): Posicion | undefined {
    return this.props.posiciones.find(
      (p) => p.simbolo === simbolo.toUpperCase(),
    );
  }
}
