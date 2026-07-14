import { Request, Response } from 'express';
import User from '../models/User';

const list = async (_req: Request, res: Response) => {
  const users = await User.find().select('-password');
  res.json(users);
};

const me = async (req: Request, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  res.json(req.user);
};

export default { list, me };
