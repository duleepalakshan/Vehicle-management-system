import { Server } from 'socket.io';
export declare class NotificationGateway {
    server: Server;
    sendNotification(message: string): void;
}
