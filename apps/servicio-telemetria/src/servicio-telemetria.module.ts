import { Module } from '@nestjs/common';
import { TelemetriaController } from './infrastructure/controllers/telemetria.controller';
import { TelemetriaEnMemoriaRepository } from './infrastructure/persistence/telemetria-en-memoria.repository';
import { RegistrarEventoUseCase } from './application/use-cases/registrar-evento.use-case';
import { TELEMETRIA_REPOSITORY_PORT } from './application/ports/telemetria.repository.port';

@Module({
  controllers: [TelemetriaController],
  providers: [
    {
      provide: TELEMETRIA_REPOSITORY_PORT,
      useClass: TelemetriaEnMemoriaRepository,
    },
    {
      provide: RegistrarEventoUseCase,
      useFactory: (repo: TelemetriaEnMemoriaRepository) =>
        new RegistrarEventoUseCase(repo),
      inject: [TELEMETRIA_REPOSITORY_PORT],
    },
  ],
})
export class ServicioTelemetriaModule {}
