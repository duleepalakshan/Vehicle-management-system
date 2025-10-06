import { Controller, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { diskStorage } from 'multer';
import { extname, join } from 'path';

@Controller()
export class AppController {
  constructor(
    @InjectQueue('import-queue')
    private readonly importQueue: Queue,
  ) {}

  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        // store uploads in the project-root/uploads folder
         destination: join(process.cwd(), 'uploads'),
        //destination: join(__dirname, '..', '..', 'uploads'),
        filename: (req, file, cb) => {
          const randomName = Array(32)
            .fill(null)
            .map(() => Math.round(Math.random() * 16).toString(16))
            .join('');
          cb(null, `${randomName}${extname(file.originalname)}`);
        },
      }),
    }),
  )
  async uploadFile(@UploadedFile() file: Express.Multer.File,): Promise<{ message: string }> {
    // DEBUG LOG: show entire file object
    console.log('[DEBUG] [API-Service] ==> Received file object:', file);

    // DEBUG LOG: show where the file has been saved
    console.log('[DEBUG] [API-Service] ==> File stored at path:', file.path);

    try {
    
      await this.importQueue.add('process-vehicle-file', {
        filePath: file.path,
        originalName: file.originalname,
      });

      // DEBUG LOG: confirm queue job details
      console.log('[API] queued', { name: 'process-vehicle-file', path: file.path });
    

      return {
        message: 'File uploaded and job added to the queue successfully',
      };
    } catch (error) {
      // DEBUG LOG: print error stack if job enqueue fails
      console.error('[DEBUG] [API-Service] ==> Error adding job to queue:', error.stack || error);
      throw error;
    }
  }
}
