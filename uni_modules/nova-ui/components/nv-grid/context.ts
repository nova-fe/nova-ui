import type { InjectionKey } from 'vue'
import type { ParentProvide } from '../../common/composables/useRelation'
import type { Numeric } from '../../common/utils/style'

export type NvGridDirection = 'horizontal' | 'vertical'

export interface NvGridProps {
  columnNum: Numeric
  iconSize: Numeric
  gutter: Numeric
  border: boolean
  center: boolean
  square: boolean
  clickable: boolean
  direction: NvGridDirection
  reverse: boolean
}

export const GRID_KEY: InjectionKey<ParentProvide<NvGridProps>> = Symbol('nv-grid')
