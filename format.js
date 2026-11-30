let LANG = 'ar'

export function setFormatLang(l) {
  LANG = l === 'en' ? 'en' : 'ar'
}

export function getFormatLang() {
  return LANG
}

const nf = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

export function money(n) {
  const v = nf.format(Math.round(Number(n) || 0))
  return LANG === 'en' ? `EGP ${v}` : `${v} ج.م`
}

// `key` is the value stored on products/categories in the database (Arabic).
// `ck` is the translation key used for display.
export const CATEGORIES = [
  { key: 'الكل', ck: 'cat.all', icon: '✨' },
  { key: 'إلكترونيات', ck: 'cat.electronics', icon: '🎧' },
  { key: 'عطور', ck: 'cat.perfumes', icon: '🧴' },
  { key: 'ساعات', ck: 'cat.watches', icon: '⌚' },
  { key: 'أحذية', ck: 'cat.shoes', icon: '👟' },
  { key: 'أزياء', ck: 'cat.fashion', icon: '🧥' },
  { key: 'إكسسوارات', ck: 'cat.accessories', icon: '🕶️' },
]

export const PRODUCT_CATEGORIES = CATEGORIES.filter((c) => c.key !== 'الكل').map((c) => c.key)

const CAT_KEY_BY_VALUE = CATEGORIES.reduce((acc, c) => {
  acc[c.key] = c.ck
  return acc
}, {})

// given a stored Arabic category value, return its translation key (or null)
export function categoryKey(value) {
  return CAT_KEY_BY_VALUE[value] || null
}

export const STATUS = {
  pending: { key: 'status.pending', label: 'قيد المراجعة', cls: 'bg-amber-500/15 text-amber-300 border-amber-500/30' },
  confirmed: { key: 'status.confirmed', label: 'تم التأكيد', cls: 'bg-sky-500/15 text-sky-300 border-sky-500/30' },
  shipped: { key: 'status.shipped', label: 'في الطريق إليك', cls: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30' },
  delivered: { key: 'status.delivered', label: 'تم التسليم', cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' },
  cancelled: { key: 'status.cancelled', label: 'ملغي', cls: 'bg-rose-500/15 text-rose-300 border-rose-500/30' },
}

export const STATUS_FLOW = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']

export const PROMO = { code: 'ELZA3YM10', percent: 10 }

export function fmtDate(iso) {
  if (!iso) return ''
  const locale = LANG === 'en' ? 'en-GB' : 'ar-EG-u-nu-latn'
  try {
    return new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso))
  } catch {
    return ''
  }
}

export function orderCode() {
  return 'EZY-' + Math.random().toString(36).slice(2, 8).toUpperCase()
}
