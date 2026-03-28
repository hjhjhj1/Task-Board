<script setup lang="ts">
import { ref } from 'vue'
import TaskCard from './TaskCard.vue'
import type { Task, TaskStatus } from '../types/task'

interface Props {
  id: TaskStatus
  title: string
  tasks: Task[]
  columnIndex: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  addTask: [columnId: TaskStatus, title: string]
  cardDragStart: [task: Task, columnId: TaskStatus]
  cardDrop: [taskId: string, fromColumnId: TaskStatus, toColumnId: TaskStatus, newIndex: number]
  columnDragStart: [index: number]
  columnDrop: [fromIndex: number, toIndex: number]
}>()

const newTaskTitle = ref('')
const isDragOver = ref(false)

const handleAddTask = () => {
  if (newTaskTitle.value.trim()) {
    emit('addTask', props.id, newTaskTitle.value.trim())
    newTaskTitle.value = ''
  }
}

const handleKeyPress = (e: KeyboardEvent) => {
  if (e.key === 'Enter') {
    handleAddTask()
  }
}

const handleDragOver = (e: DragEvent) => {
  e.preventDefault()
  isDragOver.value = true
}

const handleDragLeave = () => {
  isDragOver.value = false
}

const handleDrop = (e: DragEvent, targetIndex?: number) => {
  e.preventDefault()
  isDragOver.value = false
  
  if (e.dataTransfer) {
    const taskId = e.dataTransfer.getData('text/plain')
    if (taskId) {
      const fromColumnId = e.dataTransfer.getData('fromColumn') as TaskStatus
      const newIndex = targetIndex !== undefined ? targetIndex : props.tasks.length
      emit('cardDrop', taskId, fromColumnId, props.id, newIndex)
    }
  }
}

const handleCardDragStart = (task: Task, columnId: TaskStatus) => {
  emit('cardDragStart', task, columnId)
}

const handleColumnDragStart = (e: DragEvent) => {
  if (e.dataTransfer) {
    e.dataTransfer.setData('columnIndex', props.columnIndex.toString())
  }
  emit('columnDragStart', props.columnIndex)
}

const handleColumnDrop = (e: DragEvent) => {
  e.preventDefault()
  if (e.dataTransfer) {
    const fromIndex = parseInt(e.dataTransfer.getData('columnIndex') || '-1')
    if (fromIndex !== -1 && fromIndex !== props.columnIndex) {
      emit('columnDrop', fromIndex, props.columnIndex)
    }
  }
}
</script>

<template>
  <div
    draggable="true"
    @dragstart="handleColumnDragStart"
    @dragover="handleColumnDrop"
    class="flex-shrink-0 w-80 bg-gray-100 rounded-xl p-4"
  >
    <div class="flex items-center justify-between mb-4">
      <h2 class="font-bold text-lg text-gray-700">{{ title }}</h2>
      <span class="bg-gray-200 text-gray-600 px-2 py-1 rounded-full text-sm">
        {{ tasks.length }}
      </span>
    </div>

    <div
      @dragover="handleDragOver"
      @dragleave="handleDragLeave"
      @drop="handleDrop"
      :class="[
        'space-y-3 min-h-32 transition-colors',
        isDragOver ? 'bg-blue-50 rounded-lg' : ''
      ]"
    >
      <TaskCard
        v-for="(task, index) in tasks"
        :key="task.id"
        :task="task"
        :column-id="id"
        @drag-start="(t, c, e) => handleCardDragStart(t, c, e)"
      />
    </div>

    <div class="mt-4">
      <input
        v-model="newTaskTitle"
        @keypress="handleKeyPress"
        type="text"
        placeholder="输入任务标题..."
        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        @click="handleAddTask"
        class="mt-2 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors"
      >
        添加任务
      </button>
    </div>
  </div>
</template>
