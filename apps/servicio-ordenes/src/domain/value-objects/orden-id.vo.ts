export class OrdenId {
  private constructor(private readonly value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('OrdenId no puede estar vacío');
    }
  }

  static create(value: string): OrdenId {
    return new OrdenId(value);
  }

  getValue(): string {
    return this.value;
  }

  equals(other: OrdenId): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
