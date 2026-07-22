import { Portafolio } from '../../domain/entities/portafolio.entity';
import { PortafolioId } from '../../domain/value-objects/portafolio-id.vo';

export interface PortafolioRepositoryPort {
  guardar(portafolio: Portafolio): Promise<void>;
  buscarPorId(id: PortafolioId): Promise<Portafolio | null>;
  buscarPorUsuario(usuarioId: string): Promise<Portafolio | null>;
  eliminar(id: PortafolioId): Promise<void>;
}

export const PORTAFOLIO_REPOSITORY_PORT = Symbol('PortafolioRepositoryPort');
