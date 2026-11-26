/**
 * 内置零依赖 Unicode 图标映射表（覆盖 Vant 4 全量常用图标名）
 * 支持通过 registerIcons() 扩展自定义 Iconfont 字体与码点，完全绕开 App 端不支持 ::before 伪元素的问题
 */
const BUILTIN_GLYPHS: Record<string, string> = {
  arrow: '\u203A',
  'arrow-left': '\u2039',
  'arrow-up': '\u2303',
  'arrow-down': '\u2304',
  'arrow-double-left': '\u00AB',
  'arrow-double-right': '\u00BB',
  cross: '\u2715',
  close: '\u2715',
  clear: '\u2297',
  success: '\u2713',
  checked: '\u2714',
  fail: '\u2716',
  plus: '\u002B',
  minus: '\u2212',
  circle: '\u25CB',
  'warning-o': '\u26A0',
  'info-o': '\u24D8',
  'question-o': '\u003F',
  search: '\u2315',
  'setting-o': '\u2699',
  'home-o': '\u2302',
  'user-o': '\u263A',
  'manager-o': '\u263B',
  'friends-o': '\u263A',
  star: '\u2605',
  'star-o': '\u2606',
  like: '\u2665',
  'like-o': '\u2661',
  'delete-o': '\u232B',
  edit: '\u270E',
  'share-o': '\u21AA',
  'eye-o': '\u25C9',
  'closed-eye': '\u25CE',
  'clock-o': '\u25F7',
  'location-o': '\u2316',
  'phone-o': '\u260E',
  'cart-o': '\u2610',
  'shop-o': '\u2302',
  'service-o': '\u260E',
  'coupon-o': '\u25A8',
  'gift-o': '\u274B',
  'bag-o': '\u25A4',
  'gold-coin-o': '\u25CE',
  'records-o': '\u270D',
  'description-o': '\u2630',
  'apps-o': '\u25A6',
  'wap-nav': '\u2630',
  'more-o': '\u22EF',
  ellipsis: '\u22EF',
  replay: '\u21BB',
  'back-top': '\u2191',
  'bell-o': '\u237E',
  'chat-o': '\u2709',
  'shield-o': '\u26E8',
  'lock-o': '\u26BF',
  'filter-o': '\u25BD',
  'sort-o': '\u21C5',
  photograph: '\u25A3',
  'photo-o': '\u25A3',
  'add-o': '\u2295',
  'volume-o': '\u266B',
  'play-circle-o': '\u25B6',
  'pause-circle-o': '\u275A',
  'link-o': '\u26D3',
  qrcode: '\u25A9',
  poster: '\u25A7',
  wechat: '\u25CF',
  weibo: '\u25C8',
  'wechat-moments': '\u25CE',
  qq: '\u25C6',
  scan: '\u26F6',
  revoke: '\u21BA',
  down: '\u2193',
  upgrade: '\u2191',
  'contact-o': '\u263A'
}

const customFontRegistry = new Map<string, Record<string, string>>()

export function registerIcons(fontFamily: string, glyphs: Record<string, string>): void {
  const existing = customFontRegistry.get(fontFamily) ?? {}
  customFontRegistry.set(fontFamily, { ...existing, ...glyphs })
}

export function resolveIconGlyph(name: string, fontFamily = ''): string {
  if (fontFamily && customFontRegistry.has(fontFamily)) {
    const customMap = customFontRegistry.get(fontFamily)!
    if (customMap[name]) {
      return customMap[name]
    }
  }
  return BUILTIN_GLYPHS[name] ?? name
}

export function isImageIcon(name: string): boolean {
  return (
    name.includes('/') ||
    name.startsWith('http://') ||
    name.startsWith('https://') ||
    name.startsWith('data:image/')
  )
}
