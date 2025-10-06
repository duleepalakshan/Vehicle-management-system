import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
  cors: { origin: 'http://localhost:3000', methods: ['GET', 'POST'] },
})
export class NotificationGateway {
  @WebSocketServer() server!: Server;

  // CHANGED: align with UI event name & payload
  emitBatchComplete(count: number) {
    this.server.emit('batchComplete', { jobType: 'Import', details: { count } });
    console.log(`[NotificationGateway] batchComplete -> ${count}`);
  }

  // keep compatibility if needed
  sendNotification(message: string) {
    this.server.emit('job-update', { message });
  }
}
