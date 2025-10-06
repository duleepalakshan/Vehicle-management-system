//api-service/src/notification/notification.gateway.ts
import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({ cors: true })
export class NotificationGateway {
  @WebSocketServer()
  server: Server;

  notifyBatchComplete(notificationPayload: any){
    this.server.emit('batchComplete', notificationPayload );
  }
}
