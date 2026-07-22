export class MetricaId {
  private constructor(private readonly value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('MetricaId no puede estar vacío');
    }
  }

  static create(value: string): MetricaId {
    return new MetricaId(value);
  }

  getValue(): string {
    return this.value;
  }

  equals(other: MetricaId): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
