import type { InjectionKey } from 'vue'
import type { ParentProvide } from '../../common/composables/useRelation'

export type NvCollapseName = string | number

export interface NvCollapseProps {
  modelValue: NvCollapseName | NvCollapseName[]
  accordion: boolean
  border: boolean
}

export interface NvCollapseProvide extends ParentProvide<NvCollapseProps> {
  toggle: (name: NvCollapseName, expanded: boolean) => void
  isExpanded: (name: NvCollapseName) => boolean
}

export const COLLAPSE_KEY: InjectionKey<NvCollapseProvide> = Symbol('nv-collapse')
