import { Module } from '@nestjs/common';
import { PortafolioController } from './infrastructure/controllers/portafolio.controller';
import { PortafolioEnMemoriaRepository } from './infrastructure/persistence/portafolio-en-memoria.repository';
import { ConsultarPortafolioUseCase } from './application/use-cases/consultar-portafolio.use-case';
import { PORTAFOLIO_REPOSITORY_PORT } from './application/ports/portafolio.repository.port';

@Module({
  controllers: [PortafolioController],
  providers: [
    {
      provide: PORTAFOLIO_REPOSITORY_PORT,
      useClass: PortafolioEnMemoriaRepository,
    },
    {
      provide: ConsultarPortafolioUseCase,
      useFactory: (repo: PortafolioEnMemoriaRepository) =>
        new ConsultarPortafolioUseCase(repo),
      inject: [PORTAFOLIO_REPOSITORY_PORT],
    },
  ],
})
export class ServicioPortafolioModule {}
