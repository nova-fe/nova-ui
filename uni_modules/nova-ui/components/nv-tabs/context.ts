import type { InjectionKey } from 'vue'
import type { ParentProvide } from '../../common/composables/useRelation'
import type { Numeric } from '../../common/utils/style'

export type NvTabsType = 'line' | 'card'

export interface NvTabExposed {
  getTitle: () => string
  getName: () => Numeric | undefined
  getDisabled: () => boolean
  getDot: () => boolean
  getBadge: () => Numeric | undefined
}

export interface NvTabsProvide {
  getActive: () => Numeric
  getAnimated: () => boolean
  isTabActive: (name: Numeric | undefined, index: number) => boolean
}

export const TABS_KEY: InjectionKey<ParentProvide<NvTabsProvide, NvTabExposed>> = Symbol('nv-tabs')
