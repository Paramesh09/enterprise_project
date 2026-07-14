import { Request, Response } from 'express';
import Task from '../models/Task';
import Comment from '../models/Comment';
import ActivityLog from '../models/ActivityLog';
import notificationService from '../services/notificationService';

const list = async (req: Request, res: Response) => {
  const filters = req.query;
  const tasks = await Task.find(filters)
    .populate('assignee', 'name email role')
    .populate('reporter', 'name email role')
    .populate('comments')
    .populate('activity');
  res.json(tasks);
};

const get = async (req: Request, res: Response) => {
  const task = await Task.findById(req.params.id)
    .populate('assignee', 'name email role')
    .populate('reporter', 'name email role')
    .populate({ path: 'comments', populate: { path: 'author', select: 'name email' } })
    .populate('activity');
  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }
  res.json(task);
};

const create = async (req: Request, res: Response) => {
  const task = await Task.create({
    ...req.body,
    reporter: req.user?._id,
  });

  await ActivityLog.create({
    task: task._id,
    user: req.user!._id,
    action: 'Task created',
    details: `Created task ${task.title}`,
  });

  notificationService.emitTaskEvent(task, 'created');

  res.status(201).json(task);
};

const update = async (req: Request, res: Response) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  await ActivityLog.create({
    task: task._id,
    user: req.user!._id,
    action: 'Task updated',
    details: `Updated task ${task.title}`,
  });

  notificationService.emitTaskEvent(task, 'updated');
  res.json(task);
};

const remove = async (req: Request, res: Response) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  await ActivityLog.create({
    task: task._id,
    user: req.user!._id,
    action: 'Task deleted',
    details: `Deleted task ${task.title}`,
  });

  notificationService.emitTaskEvent(task, 'deleted');
  res.json({ message: 'Task removed' });
};

const addComment = async (req: Request, res: Response) => {
  const task = await Task.findById(req.params.id);
  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  const comment = await Comment.create({
    task: task._id,
    author: req.user!._id,
    content: req.body.content,
  });

  task.comments.push(comment._id);
  await task.save();

  await ActivityLog.create({
    task: task._id,
    user: req.user!._id,
    action: 'Comment added',
    details: `Added comment to ${task.title}`,
  });

  notificationService.emitTaskEvent(task, 'commented');
  res.status(201).json(comment);
};

export default { list, get, create, update, remove, addComment };
