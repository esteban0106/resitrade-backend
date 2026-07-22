export enum TipoOrdenEnum {
  COMPRA = 'COMPRA',
  VENTA = 'VENTA',
}

export class TipoOrden {
  private constructor(private readonly value: TipoOrdenEnum) {}

  static compra(): TipoOrden {
    return new TipoOrden(TipoOrdenEnum.COMPRA);
  }

  static venta(): TipoOrden {
    return new TipoOrden(TipoOrdenEnum.VENTA);
  }

  static from(value: string): TipoOrden {
    const upper = value.toUpperCase();
    if (!Object.values(TipoOrdenEnum).includes(upper as TipoOrdenEnum)) {
      throw new Error(`Tipo de orden inválido: ${value}`);
    }
    return new TipoOrden(upper as TipoOrdenEnum);
  }

  getValue(): TipoOrdenEnum {
    return this.value;
  }

  esCompra(): boolean {
    return this.value === TipoOrdenEnum.COMPRA;
  }

  esVenta(): boolean {
    return this.value === TipoOrdenEnum.VENTA;
  }

  equals(other: TipoOrden): boolean {
    return this.value === other.value;
  }
}
