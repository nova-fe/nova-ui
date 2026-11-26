export type Numeric = number | string

export function isDef<T>(val: T | undefined | null): val is T {
  return val !== undefined && val !== null
}

export function isNumeric(val: Numeric): boolean {
  return typeof val === 'number' || /^\d+(\.\d+)?$/.test(val)
}

/**
 * 统一尺寸单位转换：数字默认按 px，字符串（如 24rpx / 50% / 10vw）原样返回
 */
export function addUnit(value?: Numeric): string {
  if (!isDef(value) || value === '') {
    return ''
  }
  const str = String(value).trim()
  if (str === '') {
    return ''
  }
  return isNumeric(str) ? `${str}px` : str
}

function camelToKebab(key: string): string {
  if (key.startsWith('--')) {
    return key
  }
  return key.replace(/([A-Z])/g, '-$1').toLowerCase()
}

export type StyleInput = string | Record<string, string | number | undefined | null> | undefined | null

/**
 * 将 style 对象或字符串统一序列化为 CSS 字符串，避开小程序 :style 绑定 CSS 变量的对象兼容问题
 */
export function formatStyle(style: StyleInput): string {
  if (!isDef(style)) {
    return ''
  }
  if (typeof style === 'string') {
    return style.trim().replace(/;$/, '')
  }
  const parts: string[] = []
  Object.keys(style).forEach((key) => {
    const val = style[key]
    if (isDef(val) && val !== '') {
      parts.push(`${camelToKebab(key)}:${val}`)
    }
  })
  return parts.join(';')
}

export function mergeStyle(...styles: StyleInput[]): string {
  return styles
    .map((item) => formatStyle(item))
    .filter((item) => item.length > 0)
    .join(';')
}
