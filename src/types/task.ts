export type TaskStatus = 'todo' | 'inProgress' | 'done'

export interface Task {
  id: string
  title: string
  assignee: {
    name: string
    avatar: string
  }
  dueDate: string
  status: TaskStatus
  order: number
}

export interface Column {
  id: TaskStatus
  title: string
  tasks: Task[]
  order: number
}

export interface DragState {
  isDragging: boolean
  draggedItem: Task | null
  sourceColumn: TaskStatus | null
}
