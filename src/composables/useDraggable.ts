import { ref } from 'vue'
import type { Task, TaskStatus } from '../types/task'

interface DragState {
  isDragging: boolean
  draggedItem: Task | null
  sourceColumn: TaskStatus | null
  dragType: 'card' | 'column' | null
  draggedIndex: number
}

export function useDraggable() {
  const dragState = ref<DragState>({
    isDragging: false,
    draggedItem: null,
    sourceColumn: null,
    dragType: null,
    draggedIndex: -1
  })

  const startCardDrag = (task: Task, columnId: TaskStatus) => {
    dragState.value = {
      isDragging: true,
      draggedItem: task,
      sourceColumn: columnId,
      dragType: 'card',
      draggedIndex: -1
    }
  }

  const startColumnDrag = (index: number) => {
    dragState.value = {
      isDragging: true,
      draggedItem: null,
      sourceColumn: null,
      dragType: 'column',
      draggedIndex: index
    }
  }

  const endDrag = () => {
    dragState.value = {
      isDragging: false,
      draggedItem: null,
      sourceColumn: null,
      dragType: null,
      draggedIndex: -1
    }
  }

  return {
    dragState,
    startCardDrag,
    startColumnDrag,
    endDrag
  }
}
