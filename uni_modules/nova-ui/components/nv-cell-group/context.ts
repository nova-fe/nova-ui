import type { InjectionKey } from 'vue'
import type { ParentProvide } from '../../common/composables/useRelation'

export interface NvCellGroupProps {
  border: boolean
  inset: boolean
}

export const CELL_GROUP_KEY: InjectionKey<ParentProvide<NvCellGroupProps>> = Symbol('nv-cell-group')
