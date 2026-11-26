/**
 * 获取当前栈顶页面唯一标识，用于命令式 Portal（Toast/Dialog/Notify）按页面栈隔离
 */
export function getCurrentPageKey(): string {
  try {
    const pages = getCurrentPages()
    if (pages && pages.length > 0) {
      const top = pages[pages.length - 1] as unknown as {
        route?: string
        $page?: { id?: number | string; fullPath?: string }
      }
      const id = top?.$page?.id ?? pages.length
      const route = top?.route ?? top?.$page?.fullPath ?? 'page'
      return `${route}#${id}`
    }
  } catch {
    // fallback when invoked outside active page stack
  }
  return 'default#0'
}

export function isAppPlatform(): boolean {
  let flag = false
  // #ifdef APP
  flag = true
  // #endif
  return flag
}

export function isWebPlatform(): boolean {
  let flag = false
  // #ifdef WEB || H5
  flag = true
  // #endif
  return flag
}

export function isMpPlatform(): boolean {
  let flag = false
  // #ifdef MP
  flag = true
  // #endif
  return flag
}
