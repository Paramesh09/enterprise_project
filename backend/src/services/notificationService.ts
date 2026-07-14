import { Server as SocketIOServer } from 'socket.io';
import Notification from '../models/Notification';

let ioInstance: SocketIOServer | null = null;

export const initNotificationService = (io: SocketIOServer) => {
  ioInstance = io;
};

const emitTaskEvent = async (task: { _id: any; title: string; assignee?: any }, event: string) => {
  if (!ioInstance) return;
  const payload = {
    taskId: task._id,
    title: task.title,
    event,
    timestamp: new Date(),
  };

  const assigneeId = task.assignee?.toString?.();
  if (assigneeId) {
    await Notification.create({
      recipient: assigneeId,
      message: `Task ${task.title} was ${event}`,
      payload,
    });
    ioInstance.to(assigneeId).emit('notification', payload);
  }
};

export default { emitTaskEvent, initNotificationService };
