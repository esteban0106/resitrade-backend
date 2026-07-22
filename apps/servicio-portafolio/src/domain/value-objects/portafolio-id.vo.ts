export class PortafolioId {
  private constructor(private readonly value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('PortafolioId no puede estar vacío');
    }
  }

  static create(value: string): PortafolioId {
    return new PortafolioId(value);
  }

  getValue(): string {
    return this.value;
  }

  equals(other: PortafolioId): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
