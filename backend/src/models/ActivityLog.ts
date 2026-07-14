import { Document, Schema, model, Types } from 'mongoose';

export interface IActivityLog {
  task: Types.ObjectId;
  user: Types.ObjectId;
  action: string;
  details: string;
}

export interface IActivityLogDocument extends IActivityLog, Document {}

const activityLogSchema = new Schema<IActivityLogDocument>(
  {
    task: { type: Schema.Types.ObjectId, ref: 'Task', required: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    action: { type: String, required: true },
    details: { type: String, default: '' },
  },
  { timestamps: true }
);

const ActivityLog = model<IActivityLogDocument>('ActivityLog', activityLogSchema);
export default ActivityLog;
