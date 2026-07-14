import { Server as SocketIOServer } from 'socket.io';
import notificationService from '../services/notificationService';

const initSockets = (io: SocketIOServer) => {
  notificationService.initNotificationService(io);

  io.on('connection', (socket) => {
    const { userId } = socket.handshake.query;
    if (typeof userId === 'string') {
      socket.join(userId);
    }

    socket.on('joinTask', (taskId: string) => {
      socket.join(`task_${taskId}`);
    });

    socket.on('leaveTask', (taskId: string) => {
      socket.leave(`task_${taskId}`);
    });

    socket.on('disconnect', () => {
      socket.removeAllListeners();
    });
  });
};

export default initSockets;
