// services/batch-job-service/src/vehicle.module.ts


import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BullModule } from '@nestjs/bullmq';
import { VehicleService } from './vehicle.service';
import { Vehicle } from './vehicle.entity';
import { ImportProcessor } from './jobs/import.processor';
import { AppModule } from './app.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Vehicle]),
    BullModule.registerQueue({
      name: 'import-queue',
    }),
   
    forwardRef(() => AppModule),
  ],
  providers: [
    VehicleService,
    
  ],
  exports: [VehicleService],
})
export class VehicleModule {}
