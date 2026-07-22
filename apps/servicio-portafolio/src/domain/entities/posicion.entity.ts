import { ActivoId } from '../value-objects/activo-id.vo';

export interface PosicionProps {
  activoId: ActivoId;
  simbolo: string;
  cantidad: number;
  precioPromedio: number;
}

export class Posicion {
  private readonly props: PosicionProps;

  private constructor(props: PosicionProps) {
    this.props = props;
  }

  static crear(params: {
    activoId: ActivoId;
    simbolo: string;
    cantidad: number;
    precioPromedio: number;
  }): Posicion {
    if (params.cantidad < 0) {
      throw new Error('La cantidad no puede ser negativa');
    }
    if (params.precioPromedio < 0) {
      throw new Error('El precio promedio no puede ser negativo');
    }

    return new Posicion({
      activoId: params.activoId,
      simbolo: params.simbolo.toUpperCase(),
      cantidad: params.cantidad,
      precioPromedio: params.precioPromedio,
    });
  }

  static reconstituir(props: PosicionProps): Posicion {
    return new Posicion(props);
  }

  get activoId(): ActivoId {
    return this.props.activoId;
  }

  get simbolo(): string {
    return this.props.simbolo;
  }

  get cantidad(): number {
    return this.props.cantidad;
  }

  get precioPromedio(): number {
    return this.props.precioPromedio;
  }

  getValorTotal(): number {
    return this.props.cantidad * this.props.precioPromedio;
  }

  agregarCantidad(cantidad: number, precio: number): void {
    if (cantidad <= 0) {
      throw new Error('La cantidad a agregar debe ser mayor a cero');
    }
    const totalAnterior = this.props.cantidad * this.props.precioPromedio;
    const totalNuevo = cantidad * precio;
    this.props.cantidad += cantidad;
    this.props.precioPromedio =
      (totalAnterior + totalNuevo) / this.props.cantidad;
  }

  reducirCantidad(cantidad: number): void {
    if (cantidad <= 0) {
      throw new Error('La cantidad a reducir debe ser mayor a cero');
    }
    if (cantidad > this.props.cantidad) {
      throw new Error('No se puede reducir más de lo disponible');
    }
    this.props.cantidad -= cantidad;
  }
}
