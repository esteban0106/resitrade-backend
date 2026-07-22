import { Controller, Post, Body } from '@nestjs/common';
import { RegistrarEventoUseCase } from '../../application/use-cases/registrar-evento.use-case';
import { RegistrarEventoDto } from '../../application/dtos/registrar-evento.dto';
import { EventoRespuestaDto } from '../../application/dtos/evento-respuesta.dto';

@Controller('telemetria')
export class TelemetriaController {
  constructor(
    private readonly registrarEventoUseCase: RegistrarEventoUseCase,
  ) {}

  @Post('eventos')
  async registrarEvento(
    @Body() dto: RegistrarEventoDto,
  ): Promise<EventoRespuestaDto> {
    return this.registrarEventoUseCase.ejecutar(dto);
  }
}
