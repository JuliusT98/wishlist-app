// src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // 1. Validierung aktivieren
  app.useGlobalPipes(new ValidationPipe());

  // 2. CORS aktivieren
  // Das erlaubt dem Frontend, Daten vom Backend abzurufen.
  app.enableCors(); 

  await app.listen(3000);
}
bootstrap();