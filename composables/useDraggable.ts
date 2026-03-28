import { ref, onMounted, onUnmounted } from 'vue'
import type { Ref } from 'vue'

interface DragConfig {
  type: 'task' | 'column'
  data: any
}

interface DragState {
  isDragging: Ref<boolean>
  draggedItem: Ref<DragConfig | null>
  targetItem: Ref<DragConfig | null>
  startDrag: (event: MouseEvent | TouchEvent, type: 'task' | 'column', data: any) => void
  endDrag: () => void
  setTarget: (type: 'task' | 'column', data: any) => void
  clearTarget: () => void
}

export function useDraggable(): DragState {
  const isDragging = ref(false)
  const draggedItem = ref<DragConfig | null>(null)
  const targetItem = ref<DragConfig | null>(null)

  const startDrag = (event: MouseEvent | TouchEvent, type: 'task' | 'column', data: any) => {
    event.preventDefault()
    isDragging.value = true
    draggedItem.value = { type, data }
  }

  const endDrag = () => {
    isDragging.value = false
    draggedItem.value = null
    targetItem.value = null
  }

  const setTarget = (type: 'task' | 'column', data: any) => {
    if (!isDragging.value) return
    targetItem.value = { type, data }
  }

  const clearTarget = () => {
    targetItem.value = null
  }

  const handleMouseUp = () => {
    if (isDragging.value) {
      endDrag()
    }
  }

  onMounted(() => {
    document.addEventListener('mouseup', handleMouseUp)
    document.addEventListener('touchend', handleMouseUp)
  })

  onUnmounted(() => {
    document.removeEventListener('mouseup', handleMouseUp)
    document.removeEventListener('touchend', handleMouseUp)
  })

  return {
    isDragging,
    draggedItem,
    targetItem,
    startDrag,
    endDrag,
    setTarget,
    clearTarget
  }
}

export const draggableState = useDraggable()
