import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ⚔️ Escudo global: rechaza datos no declarados en los DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,            // elimina propiedades no listadas en el DTO
      forbidNonWhitelisted: true, // lanza error 400 si llegan propiedades extra
      transform: true,            // convierte los payloads al tipo del DTO
    }),
  );

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`🏴‍☠️  Bounty-API zarpando en el puerto ${port}`);
}
bootstrap();
