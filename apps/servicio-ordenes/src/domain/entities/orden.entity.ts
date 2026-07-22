import { OrdenId } from '../value-objects/orden-id.vo';
import { TipoOrden } from '../value-objects/tipo-orden.vo';
import { EstadoOrden } from '../value-objects/estado-orden.vo';

export interface OrdenProps {
  id: OrdenId;
  simbolo: string;
  cantidad: number;
  precio: number;
  tipo: TipoOrden;
  estado: EstadoOrden;
  usuarioId: string;
  creadaEn: Date;
  actualizadaEn: Date;
}

export class Orden {
  private readonly props: OrdenProps;

  private constructor(props: OrdenProps) {
    this.props = props;
  }

  static crear(params: {
    id: OrdenId;
    simbolo: string;
    cantidad: number;
    precio: number;
    tipo: TipoOrden;
    usuarioId: string;
  }): Orden {
    if (params.cantidad <= 0) {
      throw new Error('La cantidad debe ser mayor a cero');
    }
    if (params.precio <= 0) {
      throw new Error('El precio debe ser mayor a cero');
    }
    if (!params.simbolo || params.simbolo.trim().length === 0) {
      throw new Error('El símbolo no puede estar vacío');
    }

    const ahora = new Date();
    return new Orden({
      id: params.id,
      simbolo: params.simbolo.toUpperCase(),
      cantidad: params.cantidad,
      precio: params.precio,
      tipo: params.tipo,
      estado: EstadoOrden.pendiente(),
      usuarioId: params.usuarioId,
      creadaEn: ahora,
      actualizadaEn: ahora,
    });
  }

  static reconstituir(props: OrdenProps): Orden {
    return new Orden(props);
  }

  get id(): OrdenId {
    return this.props.id;
  }

  get simbolo(): string {
    return this.props.simbolo;
  }

  get cantidad(): number {
    return this.props.cantidad;
  }

  get precio(): number {
    return this.props.precio;
  }

  get tipo(): TipoOrden {
    return this.props.tipo;
  }

  get estado(): EstadoOrden {
    return this.props.estado;
  }

  get usuarioId(): string {
    return this.props.usuarioId;
  }

  get creadaEn(): Date {
    return this.props.creadaEn;
  }

  get actualizadaEn(): Date {
    return this.props.actualizadaEn;
  }

  ejecutar(): void {
    if (!this.props.estado.puedeTransicionarA(EstadoOrden.ejecutada())) {
      throw new Error('No se puede ejecutar una orden que no está pendiente');
    }
    this.props.estado = EstadoOrden.ejecutada();
    this.props.actualizadaEn = new Date();
  }

  cancelar(): void {
    if (!this.props.estado.puedeTransicionarA(EstadoOrden.cancelada())) {
      throw new Error('No se puede cancelar una orden que no está pendiente');
    }
    this.props.estado = EstadoOrden.cancelada();
    this.props.actualizadaEn = new Date();
  }

  rechazar(): void {
    if (!this.props.estado.puedeTransicionarA(EstadoOrden.rechazada())) {
      throw new Error('No se puede rechazar una orden que no está pendiente');
    }
    this.props.estado = EstadoOrden.rechazada();
    this.props.actualizadaEn = new Date();
  }

  getMontoTotal(): number {
    return this.props.cantidad * this.props.precio;
  }
}
