import { getCurrentPageKey } from '../utils/platform'

export type NvToastType = 'text' | 'loading' | 'success' | 'fail'
export type NvToastPosition = 'top' | 'middle' | 'bottom'

export interface NvToastOptions {
  type?: NvToastType
  message?: string | number
  position?: NvToastPosition
  duration?: number
  forbidClick?: boolean
  icon?: string
  overlay?: boolean
}

export type NvDialogTheme = 'default' | 'round-button'
export type NvDialogAction = 'confirm' | 'cancel'

export interface NvDialogOptions {
  title?: string
  message?: string
  theme?: NvDialogTheme
  showConfirmButton?: boolean
  showCancelButton?: boolean
  confirmButtonText?: string
  cancelButtonText?: string
  confirmButtonColor?: string
  cancelButtonColor?: string
  closeOnClickOverlay?: boolean
  beforeClose?: (action: NvDialogAction) => boolean | Promise<boolean>
}

export type NvNotifyType = 'primary' | 'success' | 'danger' | 'warning'
export type NvNotifyPosition = 'top' | 'bottom'

export interface NvNotifyOptions {
  type?: NvNotifyType
  message?: string | number
  duration?: number
  color?: string
  background?: string
  position?: NvNotifyPosition
  lockScroll?: boolean
}

export interface NvImagePreviewOptions {
  images: string[]
  startPosition?: number
  showIndex?: boolean
  loop?: boolean
  closeable?: boolean
  onChange?: (index: number) => void
  onClose?: () => void
}

export interface NvPortalController {
  openToast: (options: NvToastOptions) => void
  closeToast: () => void
  openDialog: (options: NvDialogOptions) => Promise<NvDialogAction>
  closeDialog: () => void
  openNotify?: (options: NvNotifyOptions) => void
  closeNotify?: () => void
  openImagePreview?: (options: NvImagePreviewOptions) => void
  closeImagePreview?: () => void
}

const portalMap = new Map<string, NvPortalController>()
let latestPageKey = ''

export function registerPortal(controller: NvPortalController, explicitKey?: string): string {
  const key = explicitKey || getCurrentPageKey()
  portalMap.set(key, controller)
  latestPageKey = key
  return key
}

export function unregisterPortal(key: string): void {
  portalMap.delete(key)
  if (latestPageKey === key) {
    const keys = Array.from(portalMap.keys())
    latestPageKey = keys.length > 0 ? keys[keys.length - 1] : ''
  }
}

function getActivePortal(): NvPortalController | undefined {
  const currentKey = getCurrentPageKey()
  return portalMap.get(currentKey) ?? (latestPageKey ? portalMap.get(latestPageKey) : undefined)
}

function normalizeToastOptions(input: string | NvToastOptions): NvToastOptions {
  if (typeof input === 'string') {
    return { message: input }
  }
  return { ...input }
}

export function showToast(input: string | NvToastOptions): void {
  const options = normalizeToastOptions(input)
  const portal = getActivePortal()
  if (portal) {
    portal.openToast(options)
    return
  }
  const icon =
    options.type === 'success'
      ? 'success'
      : options.type === 'fail'
        ? 'error'
        : options.type === 'loading'
          ? 'loading'
          : 'none'
  uni.showToast({
    title: String(options.message ?? ''),
    icon,
    duration: options.duration ?? 2000,
    mask: Boolean(options.forbidClick)
  })
}

export function showLoadingToast(input: string | NvToastOptions = '加载中...'): void {
  const options = normalizeToastOptions(input)
  showToast({
    duration: 0,
    forbidClick: true,
    ...options,
    type: 'loading'
  })
}

export function showSuccessToast(input: string | NvToastOptions): void {
  const options = normalizeToastOptions(input)
  showToast({ ...options, type: 'success' })
}

export function showFailToast(input: string | NvToastOptions): void {
  const options = normalizeToastOptions(input)
  showToast({ ...options, type: 'fail' })
}

export function closeToast(): void {
  const portal = getActivePortal()
  if (portal) {
    portal.closeToast()
  } else {
    uni.hideToast()
  }
}

export function showDialog(options: NvDialogOptions): Promise<NvDialogAction> {
  const portal = getActivePortal()
  if (portal) {
    return portal.openDialog({
      showCancelButton: false,
      showConfirmButton: true,
      ...options
    })
  }
  return new Promise((resolve, reject) => {
    uni.showModal({
      title: options.title ?? '',
      content: options.message ?? '',
      showCancel: Boolean(options.showCancelButton),
      confirmText: options.confirmButtonText ?? '确认',
      cancelText: options.cancelButtonText ?? '取消',
      success: (res) => {
        if (res.confirm) {
          resolve('confirm')
        } else {
          reject('cancel')
        }
      },
      fail: () => reject('cancel')
    })
  })
}

export function showConfirmDialog(options: NvDialogOptions): Promise<NvDialogAction> {
  return showDialog({
    showCancelButton: true,
    showConfirmButton: true,
    ...options
  })
}

export function closeDialog(): void {
  const portal = getActivePortal()
  portal?.closeDialog()
}

export function showNotify(input: string | NvNotifyOptions): void {
  const options: NvNotifyOptions =
    typeof input === 'string' ? { message: input } : { ...input }
  const portal = getActivePortal()
  if (portal?.openNotify) {
    portal.openNotify(options)
    return
  }
  showToast({
    message: options.message,
    position: options.position === 'bottom' ? 'bottom' : 'top',
    duration: options.duration ?? 3000
  })
}

export function closeNotify(): void {
  const portal = getActivePortal()
  portal?.closeNotify?.()
}

export function showImagePreview(input: string[] | NvImagePreviewOptions): void {
  const options: NvImagePreviewOptions = Array.isArray(input)
    ? { images: input }
    : { ...input }
  const portal = getActivePortal()
  if (portal?.openImagePreview) {
    portal.openImagePreview(options)
    return
  }
  uni.previewImage({
    urls: options.images,
    current: options.startPosition ?? 0
  })
}

export function closeImagePreview(): void {
  const portal = getActivePortal()
  portal?.closeImagePreview?.()
}
