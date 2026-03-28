import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Task, TaskStatus, Column } from '../types/task'

const generateId = (): string => Date.now().toString(36) + Math.random().toString(36).substr(2)

export const useTaskStore = defineStore('task', () => {
  const columns = ref<Column[]>([
    { id: 'todo', title: '待办', tasks: [], order: 0 },
    { id: 'inProgress', title: '进行中', tasks: [], order: 1 },
    { id: 'done', title: '已完成', tasks: [], order: 2 }
  ])

  const sortedColumns = computed(() => [...columns.value].sort((a, b) => a.order - b.order))

  const addTask = (columnId: TaskStatus, title: string) => {
    const column = columns.value.find(col => col.id === columnId)
    if (!column) return

    const newTask: Task = {
      id: generateId(),
      title,
      assignee: {
        name: '用户',
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${generateId()}`
      },
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: columnId,
      order: column.tasks.length
    }

    column.tasks.push(newTask)
  }

  const moveTask = (taskId: string, fromColumnId: TaskStatus, toColumnId: TaskStatus, newIndex: number) => {
    const fromColumn = columns.value.find(col => col.id === fromColumnId)
    const toColumn = columns.value.find(col => col.id === toColumnId)

    if (!fromColumn || !toColumn) return

    const taskIndex = fromColumn.tasks.findIndex(t => t.id === taskId)
    if (taskIndex === -1) return

    const [task] = fromColumn.tasks.splice(taskIndex, 1)
    task.status = toColumnId
    toColumn.tasks.splice(newIndex, 0, task)

    toColumn.tasks.forEach((t, i) => {
      t.order = i
    })
  }

  const moveColumn = (fromIndex: number, toIndex: number) => {
    const [column] = columns.value.splice(fromIndex, 1)
    columns.value.splice(toIndex, 0, column)

    columns.value.forEach((col, i) => {
      col.order = i
    })
  }

  const getTasksByColumn = (columnId: TaskStatus) => {
    const column = columns.value.find(col => col.id === columnId)
    return column ? [...column.tasks].sort((a, b) => a.order - b.order) : []
  }

  return {
    columns,
    sortedColumns,
    addTask,
    moveTask,
    moveColumn,
    getTasksByColumn
  }
})
