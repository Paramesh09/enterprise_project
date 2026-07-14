import { Request, Response } from 'express';
import Notification from '../models/Notification';

const list = async (req: Request, res: Response) => {
  const notifications = await Notification.find({ recipient: req.user!._id }).sort({ createdAt: -1 });
  res.json(notifications);
};

const markRead = async (req: Request, res: Response) => {
  const notification = await Notification.findOneAndUpdate(
    { _id: req.params.id, recipient: req.user!._id },
    { read: true },
    { new: true }
  );
  if (!notification) {
    return res.status(404).json({ message: 'Notification not found' });
  }
  res.json(notification);
};

export default { list, markRead };
