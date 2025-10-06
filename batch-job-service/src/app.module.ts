import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BullModule } from '@nestjs/bullmq';
import { VehicleModule } from './vehicle.module';
import { NotificationGateway } from './notification/notification.gateway';
import { Vehicle } from './vehicle.entity'; 


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      schema: 'public',
      synchronize: true,

      entities: [Vehicle],
    }),
    BullModule.forRoot({
      connection: {
        host: process.env.REDIS_HOST,
        port: Number(process.env.REDIS_PORT),
      },
    }),
    BullModule.registerQueue({ name: 'import-queue' }),
    VehicleModule,
  ], // CHANGED: register gateway
  providers: [NotificationGateway],
  exports: [NotificationGateway],
})
export class AppModule {}
