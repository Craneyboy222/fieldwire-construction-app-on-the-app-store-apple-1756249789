import { Server } from 'socket.io';
import { Logger } from '../utils/logger';

export class NotificationService {
  private io: Server;

  constructor(server: any) {
    this.io = new Server(server, {
      cors: {
        origin: '*',
        methods: ['GET', 'POST']
      }
    });
    this.io.on('connection', (socket) => {
      Logger.info(`User connected: ${socket.id}`);
      socket.on('disconnect', () => {
        Logger.info(`User disconnected: ${socket.id}`);
      });
    });
  }

  sendNotification(userId: string, message: string) {
    try {
      this.io.to(userId).emit('notification', message);
      Logger.info(`Notification sent to user ${userId}: ${message}`);
    } catch (error) {
      Logger.error('Error sending notification', error);
      throw new Error('Notification sending failed');
    }
  }
}