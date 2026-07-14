import { Document, Schema, model, Types } from 'mongoose';

export interface IComment {
  task: Types.ObjectId;
  author: Types.ObjectId;
  content: string;
}

export interface ICommentDocument extends IComment, Document {}

const commentSchema = new Schema<ICommentDocument>(
  {
    task: { type: Schema.Types.ObjectId, ref: 'Task', required: true },
    author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    content: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const Comment = model<ICommentDocument>('Comment', commentSchema);
export default Comment;
