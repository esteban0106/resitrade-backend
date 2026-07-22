import { Orden } from '../../domain/entities/orden.entity';
import { OrdenId } from '../../domain/value-objects/orden-id.vo';

export interface OrdenRepositoryPort {
  guardar(orden: Orden): Promise<void>;
  buscarPorId(id: OrdenId): Promise<Orden | null>;
  buscarPorUsuario(usuarioId: string): Promise<Orden[]>;
  eliminar(id: OrdenId): Promise<void>;
}

export const ORDEN_REPOSITORY_PORT = Symbol('OrdenRepositoryPort');
