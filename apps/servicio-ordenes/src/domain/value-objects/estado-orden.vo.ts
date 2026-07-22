export enum EstadoOrdenEnum {
  PENDIENTE = 'PENDIENTE',
  EJECUTADA = 'EJECUTADA',
  CANCELADA = 'CANCELADA',
  RECHAZADA = 'RECHAZADA',
}

export class EstadoOrden {
  private constructor(private readonly value: EstadoOrdenEnum) {}

  static pendiente(): EstadoOrden {
    return new EstadoOrden(EstadoOrdenEnum.PENDIENTE);
  }

  static ejecutada(): EstadoOrden {
    return new EstadoOrden(EstadoOrdenEnum.EJECUTADA);
  }

  static cancelada(): EstadoOrden {
    return new EstadoOrden(EstadoOrdenEnum.CANCELADA);
  }

  static rechazada(): EstadoOrden {
    return new EstadoOrden(EstadoOrdenEnum.RECHAZADA);
  }

  static from(value: string): EstadoOrden {
    const upper = value.toUpperCase();
    if (!Object.values(EstadoOrdenEnum).includes(upper as EstadoOrdenEnum)) {
      throw new Error(`Estado de orden inválido: ${value}`);
    }
    return new EstadoOrden(upper as EstadoOrdenEnum);
  }

  getValue(): EstadoOrdenEnum {
    return this.value;
  }

  esPendiente(): boolean {
    return this.value === EstadoOrdenEnum.PENDIENTE;
  }

  puedeTransicionarA(nuevoEstado: EstadoOrden): boolean {
    const transicionesValidas: Record<EstadoOrdenEnum, EstadoOrdenEnum[]> = {
      [EstadoOrdenEnum.PENDIENTE]: [
        EstadoOrdenEnum.EJECUTADA,
        EstadoOrdenEnum.CANCELADA,
        EstadoOrdenEnum.RECHAZADA,
      ],
      [EstadoOrdenEnum.EJECUTADA]: [],
      [EstadoOrdenEnum.CANCELADA]: [],
      [EstadoOrdenEnum.RECHAZADA]: [],
    };

    return transicionesValidas[this.value].includes(nuevoEstado.value);
  }

  equals(other: EstadoOrden): boolean {
    return this.value === other.value;
  }
}
