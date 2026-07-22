export class ActivoId {
  private constructor(private readonly value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('ActivoId no puede estar vacío');
    }
  }

  static create(value: string): ActivoId {
    return new ActivoId(value);
  }

  getValue(): string {
    return this.value;
  }

  equals(other: ActivoId): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
