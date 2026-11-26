import type { InjectionKey } from 'vue'
import type { ParentProvide } from '../../common/composables/useRelation'
import type { Numeric } from '../../common/utils/style'

export interface NvStepsProps {
  active: Numeric
  direction: 'horizontal' | 'vertical'
  activeColor: string
  inactiveColor: string
  activeIcon: string
  inactiveIcon: string
  finishIcon: string
}

export interface NvStepsProvide extends ParentProvide<NvStepsProps> {
  onClickStep: (index: number) => void
}

export const STEPS_KEY: InjectionKey<NvStepsProvide> = Symbol('nv-steps')
