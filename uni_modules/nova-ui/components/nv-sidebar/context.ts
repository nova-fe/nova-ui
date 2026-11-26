import type { InjectionKey } from 'vue'
import type { ParentProvide } from '../../common/composables/useRelation'
import type { Numeric } from '../../common/utils/style'

export interface NvSidebarProvide {
  getActive: () => Numeric
  setActive: (index: number) => void
}

export const SIDEBAR_KEY: InjectionKey<ParentProvide<NvSidebarProvide>> = Symbol('nv-sidebar')
