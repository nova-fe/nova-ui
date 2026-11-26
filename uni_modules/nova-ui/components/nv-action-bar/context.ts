import type { InjectionKey } from 'vue'
import type { ParentProvide } from '../../common/composables/useRelation'

export interface NvActionBarProps {
  safeAreaInsetBottom: boolean
  placeholder: boolean
}

export interface NvActionBarChildExposed {
  kind: 'button' | 'icon'
}

export const ACTION_BAR_KEY: InjectionKey<
  ParentProvide<NvActionBarProps, NvActionBarChildExposed>
> = Symbol('nv-action-bar')
