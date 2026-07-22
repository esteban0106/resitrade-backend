import { NestFactory } from '@nestjs/core';
import { ServicioTelemetriaModule } from './servicio-telemetria.module';

async function bootstrap() {
  const app = await NestFactory.create(ServicioTelemetriaModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
