import { defineStore } from 'pinia'
import type { BoardState, Task, Column, TaskStatus, AddTaskPayload } from '../types/task'

export const useBoardStore = defineStore('board', {
  state: (): BoardState => ({
    columns: [
      {
        id: 'todo',
        title: '待办',
        status: 'todo',
        taskIds: ['1', '2']
      },
      {
        id: 'inProgress',
        title: '进行中',
        status: 'inProgress',
        taskIds: ['3']
      },
      {
        id: 'done',
        title: '已完成',
        status: 'done',
        taskIds: ['4']
      }
    ],
    tasks: {
      '1': {
        id: '1',
        title: '设计用户界面',
        assignee: { id: '1', name: '张三', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=1' },
        dueDate: new Date(Date.now() - 86400000), // 昨天
        status: 'todo',
        createdAt: new Date()
      },
      '2': {
        id: '2',
        title: '编写API文档',
        assignee: { id: '2', name: '李四', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=2' },
        dueDate: new Date(Date.now() + 86400000 * 3), // 后天
        status: 'todo',
        createdAt: new Date()
      },
      '3': {
        id: '3',
        title: '实现登录功能',
        assignee: { id: '3', name: '王五', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=3' },
        dueDate: new Date(Date.now() + 86400000 * 5), // 5天后
        status: 'inProgress',
        createdAt: new Date()
      },
      '4': {
        id: '4',
        title: '修复首页bug',
        assignee: { id: '1', name: '张三', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=1' },
        dueDate: new Date(Date.now() - 86400000 * 2), // 前天
        status: 'done',
        createdAt: new Date()
      }
    },
    assignees: [
      { id: '1', name: '张三', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=1' },
      { id: '2', name: '李四', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=2' },
      { id: '3', name: '王五', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=3' }
    ]
  }),

  getters: {
    getColumns: (state) => state.columns,
    getTasks: (state) => state.tasks,
    getAssignees: (state) => state.assignees,
    
    getTasksByColumnId: (state) => (columnId: string) => {
      const column = state.columns.find(c => c.id === columnId)
      if (!column) return []
      return column.taskIds.map(id => state.tasks[id]).filter(Boolean)
    }
  },

  actions: {
    addTask(payload: AddTaskPayload) {
      const randomAssignee = this.assignees[Math.floor(Math.random() * this.assignees.length)]
      const taskId = Date.now().toString()
      
      const newTask: Task = {
        id: taskId,
        title: payload.title,
        assignee: randomAssignee,
        dueDate: new Date(Date.now() + 86400000 * 7), // 7天后
        status: payload.status,
        createdAt: new Date()
      }
      
      this.tasks[taskId] = newTask
      
      const column = this.columns.find(c => c.status === payload.status)
      if (column) {
        column.taskIds.push(taskId)
      }
    },

    updateTaskStatus(taskId: string, newStatus: TaskStatus) {
      const task = this.tasks[taskId]
      if (!task) return

      // 从原列移除
      const oldColumn = this.columns.find(c => c.status === task.status)
      if (oldColumn) {
        oldColumn.taskIds = oldColumn.taskIds.filter(id => id !== taskId)
      }

      // 添加到新列
      const newColumn = this.columns.find(c => c.status === newStatus)
      if (newColumn) {
        newColumn.taskIds.push(taskId)
      }

      // 更新任务状态
      task.status = newStatus
    },

    moveTask(taskId: string, targetColumnId: string, targetIndex: number) {
      const task = this.tasks[taskId]
      if (!task) return

      // 从原列移除
      const oldColumn = this.columns.find(c => c.status === task.status)
      if (oldColumn) {
        oldColumn.taskIds = oldColumn.taskIds.filter(id => id !== taskId)
      }

      // 添加到新列的指定位置
      const newColumn = this.columns.find(c => c.id === targetColumnId)
      if (newColumn) {
        newColumn.taskIds.splice(targetIndex, 0, taskId)
        const newStatus = newColumn.status
        task.status = newStatus
      }
    },

    reorderColumn(columnId: string, targetIndex: number) {
      const columnIndex = this.columns.findIndex(c => c.id === columnId)
      if (columnIndex === -1) return

      const [column] = this.columns.splice(columnIndex, 1)
      this.columns.splice(targetIndex, 0, column)
    }
  }
})
