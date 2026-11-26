export interface NvLunarInfo {
  lunarYear: number
  lunarMonth: number
  lunarDay: number
  isLeap: boolean
  monthCn: string
  dayCn: string
  ganZhiYear: string
  animal: string
  festival: string
  term: string
  displayText: string
  isHighlight: boolean
}

/**
 * 1900 - 2100 农历编码表（共 201 项）
 * bit 0-3: 闰月月份（0 表示无闰月）
 * bit 4-15: 1..12 月大小月（1 为 30 天，0 为 29 天）
 * bit 16: 闰月大小月（1 为 30 天，0 为 29 天）
 */
const LUNAR_INFO: number[] = [
  0x04bd8, 0x04ae0, 0x0a570, 0x054d5, 0x0d260, 0x0d950, 0x16554, 0x056a0, 0x09ad0, 0x055d2,
  0x04ae0, 0x0a5b6, 0x0a4d0, 0x0d250, 0x1d255, 0x0b540, 0x0d6a0, 0x0ada2, 0x095b0, 0x14977,
  0x04970, 0x0a4b0, 0x0b4b5, 0x06a50, 0x06d40, 0x1ab54, 0x02b60, 0x09570, 0x052f2, 0x04970,
  0x06566, 0x0d4a0, 0x0ea50, 0x06e95, 0x05ad0, 0x02b60, 0x186e3, 0x092e0, 0x1c8d7, 0x0c950,
  0x0d4a0, 0x1d8a6, 0x0b550, 0x056a0, 0x1a5b4, 0x025d0, 0x092d0, 0x0d2b2, 0x0a950, 0x0b557,
  0x06ca0, 0x0b550, 0x15355, 0x04da0, 0x0a5b0, 0x14573, 0x052b0, 0x0a9a8, 0x0e950, 0x06aa0,
  0x0aea6, 0x0ab50, 0x04b60, 0x0aae4, 0x0a570, 0x05260, 0x0f263, 0x0d950, 0x05b57, 0x056a0,
  0x096d0, 0x04dd5, 0x04ad0, 0x0a4d0, 0x0d4d4, 0x0d250, 0x0d558, 0x0b540, 0x0b6a0, 0x195a6,
  0x095b0, 0x049b0, 0x0a974, 0x0a4b0, 0x0b27a, 0x06a50, 0x06d40, 0x0af46, 0x0ab60, 0x09570,
  0x04af5, 0x04970, 0x064b0, 0x074a3, 0x0ea50, 0x06b58, 0x055c0, 0x0ab60, 0x096d5, 0x092e0,
  0x0c960, 0x0d954, 0x0d4a0, 0x0da50, 0x07552, 0x056a0, 0x0abb7, 0x025d0, 0x092d0, 0x0cab5,
  0x0a950, 0x0b4a0, 0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, 0x15176, 0x052b0, 0x0a930,
  0x07954, 0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6, 0x0a4e0, 0x0d260, 0x0ea65, 0x0d530,
  0x05aa0, 0x076a3, 0x096d0, 0x04afb, 0x04ad0, 0x0a4d0, 0x1d0b6, 0x0d250, 0x0d520, 0x0dd45,
  0x0b5a0, 0x056d0, 0x055b2, 0x049b0, 0x0a577, 0x0a4b0, 0x0aa50, 0x1b255, 0x06d20, 0x0ada0,
  0x14b63, 0x09370, 0x049f8, 0x04970, 0x064b0, 0x168a6, 0x0ea50, 0x06b20, 0x1a6c4, 0x0aae0,
  0x0a2e0, 0x0d2e3, 0x0c960, 0x0d557, 0x0d4a0, 0x0da50, 0x05d55, 0x056a0, 0x0a6d0, 0x055d4,
  0x052d0, 0x0a9b8, 0x0a950, 0x0b4a0, 0x0b6a6, 0x0ad50, 0x055a0, 0x0aba4, 0x0a5b0, 0x052b0,
  0x0b273, 0x06930, 0x07337, 0x06aa0, 0x0ad50, 0x14b55, 0x04b60, 0x0a570, 0x054e4, 0x0d160,
  0x0e968, 0x0d520, 0x0daa0, 0x16aa6, 0x056d0, 0x04ae0, 0x0a9d4, 0x0a2d0, 0x0d150, 0x0f252,
  0x0d520
]

const SOLAR_TERM_NAMES = [
  '小寒', '大寒', '立春', '雨水', '惊蛰', '春分',
  '清明', '谷雨', '立夏', '小满', '芒种', '夏至',
  '小暑', '大暑', '立秋', '处暑', '白露', '秋分',
  '寒露', '霜降', '立冬', '小雪', '大雪', '冬至'
]

const SOLAR_TERM_INFO = [
  0, 21208, 42467, 63836, 85337, 107014,
  128867, 150921, 173149, 195551, 218072, 240693,
  263343, 285989, 308563, 331033, 353350, 375494,
  397447, 419210, 440795, 462224, 483532, 504758
]

const LUNAR_MONTH_NAMES = [
  '正月', '二月', '三月', '四月', '五月', '六月',
  '七月', '八月', '九月', '十月', '冬月', '腊月'
]

const LUNAR_DAY_PREFIX = ['初', '十', '廿', '三']
const LUNAR_DAY_DIGITS = ['日', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十']

const HEAVENLY_STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸']
const EARTHLY_BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥']
const ZODIAC_ANIMALS = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪']

const LUNAR_FESTIVALS: Record<string, string> = {
  '1-1': '春节',
  '1-15': '元宵',
  '5-5': '端午',
  '7-7': '七夕',
  '7-15': '中元',
  '8-15': '中秋',
  '9-9': '重阳',
  '12-8': '腊八',
  '12-23': '小年'
}

const SOLAR_FESTIVALS: Record<string, string> = {
  '1-1': '元旦',
  '2-14': '情人节',
  '3-8': '妇女节',
  '5-1': '劳动节',
  '6-1': '儿童节',
  '10-1': '国庆节',
  '12-25': '圣诞节'
}

function getLeapMonth(year: number): number {
  return LUNAR_INFO[year - 1900] & 0xf
}

function getLeapMonthDays(year: number): number {
  if (getLeapMonth(year) === 0) return 0
  return (LUNAR_INFO[year - 1900] & 0x10000) !== 0 ? 30 : 29
}

function getMonthDays(year: number, month: number): number {
  return (LUNAR_INFO[year - 1900] & (0x10000 >> month)) !== 0 ? 30 : 29
}

function getYearDays(year: number): number {
  let sum = 348
  const code = LUNAR_INFO[year - 1900]
  for (let mask = 0x8000; mask > 0x8; mask >>= 1) {
    if ((code & mask) !== 0) {
      sum += 1
    }
  }
  return sum + getLeapMonthDays(year)
}

function formatLunarDay(day: number): string {
  if (day === 10) return '初十'
  if (day === 20) return '二十'
  if (day === 30) return '三十'
  const ten = Math.floor(day / 10)
  const unit = day % 10
  return `${LUNAR_DAY_PREFIX[ten] ?? ''}${LUNAR_DAY_DIGITS[unit] ?? ''}`
}

function getSolarTerm(year: number, month: number, day: number): string {
  const baseUtc = Date.UTC(1900, 0, 6, 2, 5)
  const idxA = (month - 1) * 2
  const idxB = idxA + 1

  const dayA = new Date(31556925974.7 * (year - 1900) + SOLAR_TERM_INFO[idxA] * 60000 + baseUtc).getUTCDate()
  if (day === dayA) return SOLAR_TERM_NAMES[idxA]

  const dayB = new Date(31556925974.7 * (year - 1900) + SOLAR_TERM_INFO[idxB] * 60000 + baseUtc).getUTCDate()
  if (day === dayB) return SOLAR_TERM_NAMES[idxB]

  return ''
}

/**
 * 公历转农历（支持 1900 ~ 2100 年，含闰月、传统节日、二十四节气、天干地支与生肖）
 */
export function solarToLunar(year: number, month: number, day: number): NvLunarInfo {
  const clampedYear = Math.min(Math.max(year, 1900), 2100)
  const baseUtc = Date.UTC(1900, 0, 31)
  const targetUtc = Date.UTC(clampedYear, month - 1, day)
  let offset = Math.floor((targetUtc - baseUtc) / 86400000)

  let lunarYear = 1900
  let daysInYear = 0
  for (let y = 1900; y <= 2100 && offset > 0; y += 1) {
    daysInYear = getYearDays(y)
    if (offset < daysInYear) {
      lunarYear = y
      break
    }
    offset -= daysInYear
    lunarYear = y + 1
  }

  if (offset < 0) {
    lunarYear = 1900
    offset = 0
  }

  const leapMonth = getLeapMonth(lunarYear)
  const monthEntries: Array<{ month: number; isLeap: boolean; days: number }> = []
  for (let m = 1; m <= 12; m += 1) {
    monthEntries.push({ month: m, isLeap: false, days: getMonthDays(lunarYear, m) })
    if (leapMonth === m) {
      monthEntries.push({ month: m, isLeap: true, days: getLeapMonthDays(lunarYear) })
    }
  }

  let lunarMonth = 1
  let isLeap = false
  for (let i = 0; i < monthEntries.length; i += 1) {
    const entry = monthEntries[i]
    if (offset < entry.days) {
      lunarMonth = entry.month
      isLeap = entry.isLeap
      break
    }
    offset -= entry.days
  }

  const lunarDay = offset + 1
  const monthName = LUNAR_MONTH_NAMES[(lunarMonth - 1) % 12] ?? `${lunarMonth}月`
  const monthCn = isLeap ? `闰${monthName}` : monthName
  const dayCn = formatLunarDay(lunarDay)

  const stemIdx = (lunarYear - 4) % 10
  const branchIdx = (lunarYear - 4) % 12
  const ganZhiYear = `${HEAVENLY_STEMS[(stemIdx + 10) % 10]}${EARTHLY_BRANCHES[(branchIdx + 12) % 12]}年`
  const animal = ZODIAC_ANIMALS[(branchIdx + 12) % 12]

  let festival = ''
  if (!isLeap) {
    if (lunarMonth === 12 && lunarDay === getMonthDays(lunarYear, 12)) {
      festival = '除夕'
    } else {
      festival = LUNAR_FESTIVALS[`${lunarMonth}-${lunarDay}`] ?? ''
    }
  }
  if (!festival) {
    festival = SOLAR_FESTIVALS[`${month}-${day}`] ?? ''
  }

  const term = getSolarTerm(clampedYear, month, day)

  let displayText = dayCn
  if (festival) {
    displayText = festival
  } else if (term) {
    displayText = term
  } else if (lunarDay === 1) {
    displayText = monthCn
  }

  const isHighlight = Boolean(festival || term || lunarDay === 1)

  return {
    lunarYear,
    lunarMonth,
    lunarDay,
    isLeap,
    monthCn,
    dayCn,
    ganZhiYear,
    animal,
    festival,
    term,
    displayText,
    isHighlight
  }
}
