import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: ['http://localhost:3000'], // UI-service origin
    credentials: true,
  });

  await app.listen(process.env.PORT || 3001);
}
bootstrap();



/*import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { existsSync, mkdirSync } from 'fs';
import { join } from 'path';

async function bootstrap() {
  // Ensure uploads directory exists
  const uploadDir = join(process.cwd(), 'uploads');
  if (!existsSync(uploadDir)) {
    mkdirSync(uploadDir, { recursive: true });
    console.log('[DEBUG] uploads Create:', uploadDir);
  } else {
    console.log('[DEBUG] uploads Exist:', uploadDir);
  }

  // Create Nest app
  const app = await NestFactory.create(AppModule);

  // Enable CORS (UI port for local dev)
  app.enableCors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true,
  });

  // Use env PORT if provided (Docker/Heroku), else default 3001
  const port = Number(process.env.PORT) || 3001;
  await app.listen(port);
  console.log(`[DEBUG] API-Service Run http://localhost:${port}`);
}

bootstrap();*/
