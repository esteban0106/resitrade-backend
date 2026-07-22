import { Module } from '@nestjs/common';
import { OrdenesController } from './infrastructure/controllers/ordenes.controller';
import { OrdenEnMemoriaRepository } from './infrastructure/persistence/orden-en-memoria.repository';
import { CrearOrdenUseCase } from './application/use-cases/crear-orden.use-case';
import { ORDEN_REPOSITORY_PORT } from './application/ports/orden.repository.port';

@Module({
  controllers: [OrdenesController],
  providers: [
    {
      provide: ORDEN_REPOSITORY_PORT,
      useClass: OrdenEnMemoriaRepository,
    },
    {
      provide: CrearOrdenUseCase,
      useFactory: (repo: OrdenEnMemoriaRepository) =>
        new CrearOrdenUseCase(repo),
      inject: [ORDEN_REPOSITORY_PORT],
    },
  ],
})
export class ServicioOrdenesModule {}
