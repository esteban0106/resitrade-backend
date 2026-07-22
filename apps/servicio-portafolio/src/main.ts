import { NestFactory } from '@nestjs/core';
import { ServicioPortafolioModule } from './servicio-portafolio.module';

async function bootstrap() {
  const app = await NestFactory.create(ServicioPortafolioModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
