<script setup lang="ts">
import { onMounted } from 'vue'
import TaskColumn from './components/TaskColumn.vue'
import { useTaskStore } from './stores/taskStore'
import { useDraggable } from './composables/useDraggable'
import type { Task, TaskStatus } from './types/task'

const taskStore = useTaskStore()
const { dragState, startCardDrag, startColumnDrag, endDrag } = useDraggable()

const handleAddTask = (columnId: TaskStatus, title: string) => {
  taskStore.addTask(columnId, title)
}

const handleCardDragStart = (task: Task, columnId: TaskStatus) => {
  startCardDrag(task, columnId)
}

const handleCardDrop = (taskId: string, fromColumnId: TaskStatus, toColumnId: TaskStatus, newIndex: number) => {
  taskStore.moveTask(taskId, fromColumnId, toColumnId, newIndex)
  endDrag()
}

const handleColumnDragStart = (index: number) => {
  startColumnDrag(index)
}

const handleColumnDrop = (fromIndex: number, toIndex: number) => {
  taskStore.moveColumn(fromIndex, toIndex)
  endDrag()
}

onMounted(() => {
  taskStore.addTask('todo', '设计用户界面')
  taskStore.addTask('todo', '编写API文档')
  taskStore.addTask('inProgress', '实现用户认证')
  taskStore.addTask('done', '项目初始化')
})
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
    <div class="max-w-7xl mx-auto">
      <h1 class="text-3xl font-bold text-gray-800 mb-8">团队任务看板</h1>
      
      <div class="flex gap-6 overflow-x-auto pb-4">
        <TaskColumn
          v-for="(column, index) in taskStore.sortedColumns"
          :key="column.id"
          :id="column.id"
          :title="column.title"
          :tasks="taskStore.getTasksByColumn(column.id)"
          :column-index="index"
          @add-task="handleAddTask"
          @card-drag-start="handleCardDragStart"
          @card-drop="handleCardDrop"
          @column-drag-start="handleColumnDragStart"
          @column-drop="handleColumnDrop"
        />
      </div>
    </div>
  </div>
</template>
