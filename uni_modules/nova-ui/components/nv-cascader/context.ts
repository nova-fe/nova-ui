import type { Numeric } from '../../common/utils/style'

export interface NvCascaderOption {
  text?: string
  value?: Numeric
  color?: string
  disabled?: boolean
  children?: NvCascaderOption[]
  [key: string]: unknown
}

export interface NvCascaderFieldNames {
  text?: string
  value?: string
  children?: string
}

export interface NvCascaderEventPayload {
  value: Numeric
  selectedOptions: NvCascaderOption[]
  tabIndex: number
}
