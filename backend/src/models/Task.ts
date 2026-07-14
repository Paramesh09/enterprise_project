import { Document, Schema, model, Types } from 'mongoose';

export interface ITask {
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'review' | 'done';
  priority: 'low' | 'medium' | 'high';
  assignee: Types.ObjectId;
  reporter: Types.ObjectId;
  dueDate?: Date;
  attachments: string[];
  comments: Types.ObjectId[];
  activity: Types.ObjectId[];
  tags: string[];
}

export interface ITaskDocument extends ITask, Document {}

const taskSchema = new Schema<ITaskDocument>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    status: { type: String, enum: ['todo', 'in-progress', 'review', 'done'], default: 'todo' },
    priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
    assignee: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    reporter: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    dueDate: { type: Date },
    attachments: [{ type: String }],
    comments: [{ type: Schema.Types.ObjectId, ref: 'Comment' }],
    activity: [{ type: Schema.Types.ObjectId, ref: 'ActivityLog' }],
    tags: [{ type: String }],
  },
  { timestamps: true }
);

const Task = model<ITaskDocument>('Task', taskSchema);
export default Task;
