import { Injectable } from '@nestjs/common';
import { Portafolio } from '../../domain/entities/portafolio.entity';
import { PortafolioId } from '../../domain/value-objects/portafolio-id.vo';
import { PortafolioRepositoryPort } from '../../application/ports/portafolio.repository.port';

@Injectable()
export class PortafolioEnMemoriaRepository implements PortafolioRepositoryPort {
  private readonly portafolios: Map<string, Portafolio> = new Map();

  guardar(portafolio: Portafolio): Promise<void> {
    this.portafolios.set(portafolio.id.getValue(), portafolio);
    return Promise.resolve();
  }

  buscarPorId(id: PortafolioId): Promise<Portafolio | null> {
    return Promise.resolve(this.portafolios.get(id.getValue()) ?? null);
  }

  buscarPorUsuario(usuarioId: string): Promise<Portafolio | null> {
    const portafolio = Array.from(this.portafolios.values()).find(
      (p) => p.usuarioId === usuarioId,
    );
    return Promise.resolve(portafolio ?? null);
  }

  eliminar(id: PortafolioId): Promise<void> {
    this.portafolios.delete(id.getValue());
    return Promise.resolve();
  }
}
