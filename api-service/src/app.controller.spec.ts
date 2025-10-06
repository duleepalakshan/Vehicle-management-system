import { Test, TestingModule } from '@nestjs/testing';
import { getQueueToken } from '@nestjs/bullmq';
import { AppController } from './app.controller';
import { Queue } from 'bullmq';

describe('AppController', () => {
  let controller: AppController;
  let mockQueue: Partial<Queue>;

  beforeEach(async () => {
    mockQueue = {
      add: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        {
          provide: getQueueToken('import-queue'),
          useValue: mockQueue,
        },
      ],
    }).compile();

    controller = module.get<AppController>(AppController);
  });

  it('should enqueue the file and return a success message', async () => {
    const fakeFile = {
      originalname: 'VehicleNEW.xlsx',
      path: 'uploads/abcd1234.xlsx',
    } as Express.Multer.File;

    jest.spyOn(console, 'log').mockImplementation();

    const result = await controller.uploadFile(fakeFile);

    expect(mockQueue.add).toHaveBeenCalledWith('process-vehicle-file', {
      filePath: fakeFile.path,
      originalName: fakeFile.originalname,
    });
    expect(result).toEqual({
      message: 'File uploaded and job added to the queue successfully',
    });
  });
});
