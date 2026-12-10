export function jpSizeClass(text: string, kind: 'kanji' | 'vocab' | 'kana') {
  const len = Array.from(text).length
  // Base = điện thoại (gọn lại), md: trở lên giữ nguyên cỡ desktop như bản v0.
  if (kind === 'kanji' || (kind === 'vocab' && len === 1)) return 'text-[88px] md:text-[140px]'
  if (kind === 'vocab') {
    if (len <= 2) return 'text-[64px] md:text-[96px]'
    if (len <= 3) return 'text-[52px] md:text-[84px]'
    return 'text-[44px] md:text-[64px]'
  }
  if (len <= 4) return 'text-[34px] md:text-[48px]'
  return 'text-[28px] md:text-[40px]'
}
