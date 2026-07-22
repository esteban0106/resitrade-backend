import { Controller, Get, Param } from '@nestjs/common';
import { ConsultarPortafolioUseCase } from '../../application/use-cases/consultar-portafolio.use-case';
import { PortafolioRespuestaDto } from '../../application/dtos/portafolio-respuesta.dto';

@Controller('portafolio')
export class PortafolioController {
  constructor(
    private readonly consultarPortafolioUseCase: ConsultarPortafolioUseCase,
  ) {}

  @Get(':usuarioId')
  async consultarPorUsuario(
    @Param('usuarioId') usuarioId: string,
  ): Promise<PortafolioRespuestaDto | null> {
    return this.consultarPortafolioUseCase.ejecutar({ usuarioId });
  }
}
