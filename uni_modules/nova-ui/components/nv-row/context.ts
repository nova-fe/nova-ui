import type { InjectionKey } from 'vue'
import type { ParentProvide } from '../../common/composables/useRelation'
import type { Numeric } from '../../common/utils/style'

export interface NvRowProvide {
  getHorizontalGutter: () => number
  getVerticalGutter: () => number
}

export function parseGutterValue(val: Numeric): number {
  if (typeof val === 'number') {
    return Number.isNaN(val) ? 0 : val
  }
  const num = parseFloat(String(val))
  return Number.isNaN(num) ? 0 : num
}

export const ROW_KEY: InjectionKey<ParentProvide<NvRowProvide>> = Symbol('nv-row')
