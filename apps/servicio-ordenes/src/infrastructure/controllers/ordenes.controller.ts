import { Controller, Post, Body } from '@nestjs/common';
import { CrearOrdenUseCase } from '../../application/use-cases/crear-orden.use-case';
import { CrearOrdenDto } from '../../application/dtos/crear-orden.dto';
import { OrdenRespuestaDto } from '../../application/dtos/orden-respuesta.dto';

@Controller('ordenes')
export class OrdenesController {
  constructor(private readonly crearOrdenUseCase: CrearOrdenUseCase) {}

  @Post()
  async crear(@Body() dto: CrearOrdenDto): Promise<OrdenRespuestaDto> {
    return this.crearOrdenUseCase.ejecutar(dto);
  }
}
