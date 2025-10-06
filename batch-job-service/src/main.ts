import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  // CHANGED: use NestFactory.create to boot WebSocketGateway
  const app = await NestFactory.create(AppModule, { logger: ['log', 'error', 'warn'] });
  app.enableCors({ origin: ['http://localhost:3000'], credentials: true });
  await app.listen(process.env.WS_PORT || 3002);
  console.log('[BatchJob-Service] ==> Worker & WebSocket Gateway up on 3002');
}
bootstrap();


