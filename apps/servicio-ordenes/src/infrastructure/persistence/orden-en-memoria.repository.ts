import { Injectable } from '@nestjs/common';
import { Orden } from '../../domain/entities/orden.entity';
import { OrdenId } from '../../domain/value-objects/orden-id.vo';
import { OrdenRepositoryPort } from '../../application/ports/orden.repository.port';

@Injectable()
export class OrdenEnMemoriaRepository implements OrdenRepositoryPort {
  private readonly ordenes: Map<string, Orden> = new Map();

  guardar(orden: Orden): Promise<void> {
    this.ordenes.set(orden.id.getValue(), orden);
    return Promise.resolve();
  }

  buscarPorId(id: OrdenId): Promise<Orden | null> {
    return Promise.resolve(this.ordenes.get(id.getValue()) ?? null);
  }

  buscarPorUsuario(usuarioId: string): Promise<Orden[]> {
    const resultado = Array.from(this.ordenes.values()).filter(
      (orden) => orden.usuarioId === usuarioId,
    );
    return Promise.resolve(resultado);
  }

  eliminar(id: OrdenId): Promise<void> {
    this.ordenes.delete(id.getValue());
    return Promise.resolve();
  }
}
