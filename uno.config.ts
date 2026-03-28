import { defineConfig, presetUno, presetIcons } from 'unocss'

export default defineConfig({
  presets: [
    presetUno(),
    presetIcons()
  ],
  shortcuts: {
    'kanban-column': 'bg-white rounded-xl shadow-lg p-4 w-80 min-h-96',
    'task-card': 'bg-white rounded-lg p-4 shadow-md mb-3 cursor-grab active:cursor-grabbing border-2 border-transparent hover:border-blue-200 transition-all duration-200',
    'task-card-dragging': 'opacity-50 border-blue-400',
    'column-dragging': 'opacity-50 scale-95'
  }
})
