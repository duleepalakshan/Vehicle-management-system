import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BullModule } from '@nestjs/bullmq';
import { VehicleService } from './vehicle.service';
import { VehicleResolver } from './vehicle.resolver';
import { Vehicle } from './vehicle.entity';
import { VehicleController } from './vehicle.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([Vehicle]),
    BullModule.registerQueue({name: 'import-queue',
    }),
  ],
  providers: [VehicleService, VehicleResolver],
  exports: [VehicleService],
  controllers: [VehicleController], 
})
export class VehicleModule {}