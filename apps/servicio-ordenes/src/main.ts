import { NestFactory } from '@nestjs/core';
import { ServicioOrdenesModule } from './servicio-ordenes.module';

async function bootstrap() {
  const app = await NestFactory.create(ServicioOrdenesModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
