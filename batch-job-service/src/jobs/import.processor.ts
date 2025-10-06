// services/batch-job-service/src/jobs/import.processor.ts

import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { VehicleService } from '../vehicle.service';
import { parseExcelFile } from '../utils/excel.parser';
import { NotificationGateway } from '../notification/notification.gateway';

@Processor('import-queue')
export class ImportProcessor extends WorkerHost {
  constructor(
    private readonly vehicleService: VehicleService, 
    private readonly notificationGateway: NotificationGateway, 
  ) {
    super();
  } 

  async process(job: Job<any, any, string>): Promise<any> {
    if (job.name === 'process-vehicle-file') {
      const { filePath, originalName } = job.data;
      console.log(
        `\n\n--- [BatchJob] ==> NEW JOB RECEIVED: ${originalName} ---`,
      );
      console.log(`[BatchJob] ==> Processing file from path: ${filePath}`);
      try {
        const vehicleRecords = await parseExcelFile(filePath);
        let count = 0;
        for (const record of vehicleRecords) {
          await this.vehicleService.create(record);
          count++;
        } // CHANGED: emit UI-friendly event
        this.notificationGateway.emitBatchComplete(count);
        return { status: 'Completed', processedRecords: count };
      } catch (error) {
        console.error(`[BatchJob] ==> !!! FILE PROCESSING FAILED !!!:`, error); 
        this.notificationGateway.sendNotification(
          `Vehicle import FAILED for file: ${originalName}`,
        );
        throw error;
      }
    }
  }
}
