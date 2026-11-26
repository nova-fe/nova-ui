import type { InjectionKey } from 'vue'
import type { ParentProvide } from '../../common/composables/useRelation'
import type { Numeric } from '../../common/utils/style'

export interface NvTabbarProvide {
  getActive: () => Numeric
  getActiveColor: () => string
  getInactiveColor: () => string
  setActive: (active: Numeric) => void
}

export const TABBAR_KEY: InjectionKey<ParentProvide<NvTabbarProvide>> = Symbol('nv-tabbar')
