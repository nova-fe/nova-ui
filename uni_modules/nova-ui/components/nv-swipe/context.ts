import type { ComputedRef, InjectionKey, Ref } from 'vue'
import type { ParentProvide } from '../../common/composables/useRelation'
import type { Numeric } from '../../common/utils/style'

export interface NvSwipeProps {
  vertical: boolean
  height: Numeric
  loop: boolean
}

export interface NvSwipeProvide extends ParentProvide<NvSwipeProps> {
  itemWidth: Ref<number>
  itemHeight: ComputedRef<number>
}

export const SWIPE_KEY: InjectionKey<NvSwipeProvide> = Symbol('nv-swipe')
