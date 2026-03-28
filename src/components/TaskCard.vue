<script setup lang="ts">
import { computed } from 'vue'
import type { Task, TaskStatus } from '../types/task'

interface Props {
  task: Task
  columnId: TaskStatus
}

const props = defineProps<Props>()

const emit = defineEmits<{
  dragStart: [task: Task, columnId: TaskStatus]
}>()

const isOverdue = computed(() => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const dueDate = new Date(props.task.dueDate)
  return dueDate < today
})

const formatDate = (date: string) => {
  const d = new Date(date)
  const month = d.getMonth() + 1
  const day = d.getDate()
  return `${month}月${day}日`
}

const handleDragStart = (e: DragEvent) => {
  e.stopPropagation()
  if (e.dataTransfer) {
    e.dataTransfer.setData('text/plain', props.task.id)
    e.dataTransfer.setData('fromColumn', props.columnId)
  }
  emit('dragStart', props.task, props.columnId)
}
</script>

<template>
  <div
    draggable="true"
    @dragstart="handleDragStart"
    class="bg-white rounded-lg shadow-md p-4 cursor-move hover:shadow-lg transition-shadow"
  >
    <h3 class="font-medium text-gray-800 mb-3 truncate">{{ task.title }}</h3>
    
    <div class="flex items-center justify-between">
      <img 
        :src="task.assignee.avatar" 
        :alt="task.assignee.name"
        class="w-8 h-8 rounded-full"
      />
      
      <span 
        :class="[
          'px-2 py-1 text-xs rounded-full',
          isOverdue ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'
        ]"
      >
        {{ formatDate(task.dueDate) }}
      </span>
    </div>
  </div>
</template>
