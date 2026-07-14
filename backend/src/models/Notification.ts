import { Document, Schema, model, Types } from 'mongoose';

export interface INotification {
  recipient: Types.ObjectId;
  message: string;
  payload: Record<string, unknown>;
  read: boolean;
}

export interface INotificationDocument extends INotification, Document {}

const notificationSchema = new Schema<INotificationDocument>(
  {
    recipient: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    message: { type: String, required: true },
    payload: { type: Schema.Types.Mixed, default: {} },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Notification = model<INotificationDocument>('Notification', notificationSchema);
export default Notification;
