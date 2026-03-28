export interface Task {
  id: string;
  title: string;
  assignee: Assignee;
  dueDate: Date;
  status: TaskStatus;
  createdAt: Date;
}

export interface Assignee {
  id: string;
  name: string;
  avatar: string;
}

export interface Column {
  id: string;
  title: string;
  status: TaskStatus;
  taskIds: string[];
}

export interface BoardState {
  columns: Column[];
  tasks: Record<string, Task>;
  assignees: Assignee[];
}

export type TaskStatus = 'todo' | 'inProgress' | 'done';

export interface AddTaskPayload {
  title: string;
  status: TaskStatus;
}
