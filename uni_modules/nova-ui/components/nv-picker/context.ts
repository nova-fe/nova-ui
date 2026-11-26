import type { Numeric } from '../../common/utils/style'

export interface NvPickerOption {
  text?: Numeric
  value?: Numeric
  disabled?: boolean
  children?: NvPickerOption[]
  [key: string]: unknown
}

export type NvPickerColumn = NvPickerOption[]

export interface NvPickerFieldNames {
  text?: string
  value?: string
  children?: string
}

export interface NvPickerConfirmEvent {
  selectedValues: Numeric[]
  selectedOptions: (NvPickerOption | undefined)[]
  selectedIndexes: number[]
}

export interface NvPickerChangeEvent extends NvPickerConfirmEvent {
  columnIndex: number
}
