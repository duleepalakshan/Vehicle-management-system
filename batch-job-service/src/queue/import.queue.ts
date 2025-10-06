import { Queue } from 'bullmq';
import { RedisOptions } from 'ioredis';
import * as dotenv from 'dotenv';
dotenv.config();

const connectionOptions: RedisOptions = {
  host: process.env.REDIS_HOST || 'redis',
  port: parseInt(process.env.REDIS_PORT ?? '6379', 10),
};

export const importQueue = new Queue('import-queue', { connection: connectionOptions });
