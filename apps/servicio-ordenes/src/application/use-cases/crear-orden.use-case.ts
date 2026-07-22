import { Orden } from '../../domain/entities/orden.entity';
import { OrdenId } from '../../domain/value-objects/orden-id.vo';
import { TipoOrden } from '../../domain/value-objects/tipo-orden.vo';
import { CrearOrdenDto } from '../dtos/crear-orden.dto';
import { OrdenRespuestaDto } from '../dtos/orden-respuesta.dto';
import { OrdenRepositoryPort } from '../ports/orden.repository.port';

export class CrearOrdenUseCase {
  constructor(private readonly ordenRepository: OrdenRepositoryPort) {}

  async ejecutar(dto: CrearOrdenDto): Promise<OrdenRespuestaDto> {
    const orden = Orden.crear({
      id: OrdenId.create(crypto.randomUUID()),
      simbolo: dto.simbolo,
      cantidad: dto.cantidad,
      precio: dto.precio,
      tipo: TipoOrden.from(dto.tipo),
      usuarioId: dto.usuarioId,
    });

    await this.ordenRepository.guardar(orden);

    return {
      id: orden.id.getValue(),
      simbolo: orden.simbolo,
      cantidad: orden.cantidad,
      precio: orden.precio,
      tipo: orden.tipo.getValue(),
      estado: orden.estado.getValue(),
      usuarioId: orden.usuarioId,
      creadaEn: orden.creadaEn.toISOString(),
      actualizadaEn: orden.actualizadaEn.toISOString(),
    };
  }
}
