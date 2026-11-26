import type { InjectionKey } from 'vue'
import type { ParentProvide } from '../../common/composables/useRelation'
import type { Numeric } from '../../common/utils/style'

export interface NvIndexBarProvide {
  getActiveIndex: () => Numeric
  getHighlightColor: () => string
  getSticky: () => boolean
  getStickyOffsetTop: () => number
  getZIndex: () => Numeric
}

export interface NvIndexAnchorExposed {
  getIndex: () => Numeric
  getTop: () => Promise<number | null>
}

export const INDEX_BAR_KEY: InjectionKey<
  ParentProvide<NvIndexBarProvide, NvIndexAnchorExposed>
> = Symbol('nv-index-bar')
