import { ref } from 'vue'

export type TouchDirection = '' | 'vertical' | 'horizontal'

interface TouchPointEvent {
  touches?: Array<{ clientX: number; clientY: number }>
  changedTouches?: Array<{ clientX: number; clientY: number }>
}

const MIN_DISTANCE = 10

function getDirection(x: number, y: number): TouchDirection {
  if (x > y && x > MIN_DISTANCE) {
    return 'horizontal'
  }
  if (y > x && y > MIN_DISTANCE) {
    return 'vertical'
  }
  return ''
}

export function useTouch() {
  const startX = ref(0)
  const startY = ref(0)
  const deltaX = ref(0)
  const deltaY = ref(0)
  const offsetX = ref(0)
  const offsetY = ref(0)
  const direction = ref<TouchDirection>('')

  const isVertical = () => direction.value === 'vertical'
  const isHorizontal = () => direction.value === 'horizontal'

  const reset = () => {
    deltaX.value = 0
    deltaY.value = 0
    offsetX.value = 0
    offsetY.value = 0
    direction.value = ''
  }

  const start = (event: TouchPointEvent) => {
    reset()
    const touch = event.touches?.[0] ?? event.changedTouches?.[0]
    if (!touch) return
    startX.value = touch.clientX
    startY.value = touch.clientY
  }

  const move = (event: TouchPointEvent) => {
    const touch = event.touches?.[0] ?? event.changedTouches?.[0]
    if (!touch) return
    deltaX.value = touch.clientX - startX.value
    deltaY.value = touch.clientY - startY.value
    offsetX.value = Math.abs(deltaX.value)
    offsetY.value = Math.abs(deltaY.value)

    if (!direction.value) {
      direction.value = getDirection(offsetX.value, offsetY.value)
    }
  }

  return {
    startX,
    startY,
    deltaX,
    deltaY,
    offsetX,
    offsetY,
    direction,
    isVertical,
    isHorizontal,
    reset,
    start,
    move
  }
}
