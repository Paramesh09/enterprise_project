export type UserRole = 'admin' | 'manager' | 'employee';

export interface IUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface ITask {
  _id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  assignee: IUser;
  reporter: IUser;
  dueDate?: string;
  tags: string[];
}
