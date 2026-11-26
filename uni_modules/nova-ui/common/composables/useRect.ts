import { getCurrentInstance } from 'vue'

export interface NvRect {
  width: number
  height: number
  top: number
  left: number
  right: number
  bottom: number
}

const EMPTY_RECT: NvRect = {
  width: 0,
  height: 0,
  top: 0,
  left: 0,
  right: 0,
  bottom: 0
}

/**
 * 跨端节点尺寸测量（App 蒸汽模式 / Web / 微信小程序 / 支付宝小程序）
 */
export function useRect(
  selector: string,
  all = false,
  instanceProxy?: unknown
): Promise<NvRect | NvRect[]> {
  const proxy = instanceProxy ?? getCurrentInstance()?.proxy
  return new Promise((resolve) => {
    const query = proxy
      ? uni.createSelectorQuery().in(proxy)
      : uni.createSelectorQuery()

    const nodeRef = all ? query.selectAll(selector) : query.select(selector)
    nodeRef
      .boundingClientRect((rect) => {
        if (!rect) {
          resolve(all ? [] : { ...EMPTY_RECT })
          return
        }
        if (Array.isArray(rect)) {
          resolve(
            rect.map((item) => ({
              width: item.width ?? 0,
              height: item.height ?? 0,
              top: item.top ?? 0,
              left: item.left ?? 0,
              right: item.right ?? 0,
              bottom: item.bottom ?? 0
            }))
          )
        } else {
          resolve({
            width: rect.width ?? 0,
            height: rect.height ?? 0,
            top: rect.top ?? 0,
            left: rect.left ?? 0,
            right: rect.right ?? 0,
            bottom: rect.bottom ?? 0
          })
        }
      })
      .exec()
  })
}
