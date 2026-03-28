<script setup lang="ts">
import { useBoardStore } from '../stores/boardStore'
import { draggableState } from '../composables/useDraggable'
import KanbanColumn from './components/KanbanColumn.vue'

const boardStore = useBoardStore()

const handleDrop = () => {
  if (draggableState.draggedItem.value && draggableState.targetItem.value) {
    if (draggableState.draggedItem.value.type === 'task' && draggableState.targetItem.value.type === 'column') {
      const taskId = draggableState.draggedItem.value.data.taskId
      const targetColumnId = draggableState.targetItem.value.data.columnId
      const targetIndex = draggableState.targetItem.value.data.index ?? -1
      
      if (targetIndex === -1) {
        boardStore.updateTaskStatus(taskId, draggableState.targetItem.value.data.status)
      } else {
        boardStore.moveTask(taskId, targetColumnId, targetIndex)
      }
    } else if (draggableState.draggedItem.value.type === 'column' && draggableState.targetItem.value.type === 'column') {
      const columnId = draggableState.draggedItem.value.data.columnId
      const targetIndex = draggableState.targetItem.value.data.index
      boardStore.reorderColumn(columnId, targetIndex)
    }
  }
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 p-8">
    <h1 class="text-4xl font-bold text-gray-800 mb-8 text-center">团队任务管理看板</h1>
    
    <div 
      class="flex gap-6 justify-center"
      @mouseup="handleDrop"
      @touchend="handleDrop"
    >
      <KanbanColumn
        v-for="column in boardStore.getColumns"
        :key="column.id"
        :column="column"
      />
    </div>
  </div>
</template>
