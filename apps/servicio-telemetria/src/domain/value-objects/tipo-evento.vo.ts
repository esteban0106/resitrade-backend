export enum TipoEventoEnum {
  ORDEN_CREADA = 'ORDEN_CREADA',
  ORDEN_EJECUTADA = 'ORDEN_EJECUTADA',
  ORDEN_CANCELADA = 'ORDEN_CANCELADA',
  ORDEN_RECHAZADA = 'ORDEN_RECHAZADA',
  PORTAFOLIO_ACTUALIZADO = 'PORTAFOLIO_ACTUALIZADO',
  SESION_INICIADA = 'SESION_INICIADA',
  ERROR_SISTEMA = 'ERROR_SISTEMA',
}

export class TipoEvento {
  private constructor(private readonly value: TipoEventoEnum) {}

  static from(value: string): TipoEvento {
    const upper = value.toUpperCase();
    if (!Object.values(TipoEventoEnum).includes(upper as TipoEventoEnum)) {
      throw new Error(`Tipo de evento inválido: ${value}`);
    }
    return new TipoEvento(upper as TipoEventoEnum);
  }

  static ordenCreada(): TipoEvento {
    return new TipoEvento(TipoEventoEnum.ORDEN_CREADA);
  }

  static errorSistema(): TipoEvento {
    return new TipoEvento(TipoEventoEnum.ERROR_SISTEMA);
  }

  getValue(): TipoEventoEnum {
    return this.value;
  }

  equals(other: TipoEvento): boolean {
    return this.value === other.value;
  }
}
