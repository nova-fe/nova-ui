import { ref } from 'vue'

export interface NvSafeAreaInsets {
  top: number
  bottom: number
  left: number
  right: number
  statusBarHeight: number
}

/**
 * 获取跨端安全区与状态栏高度
 */
export function useSafeArea() {
  const insets = ref<NvSafeAreaInsets>({
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    statusBarHeight: 0
  })

  try {
    const info = uni.getWindowInfo?.()
    if (info) {
      const safe = info.safeAreaInsets ?? { top: 0, bottom: 0, left: 0, right: 0 }
      insets.value = {
        top: safe.top ?? 0,
        bottom: safe.bottom ?? 0,
        left: safe.left ?? 0,
        right: safe.right ?? 0,
        statusBarHeight: info.statusBarHeight ?? 0
      }
    }
  } catch {
    // fallback to zero insets
  }

  return insets
}
