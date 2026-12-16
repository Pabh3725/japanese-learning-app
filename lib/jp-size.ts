export function jpSizeClass(text: string, kind: 'kanji' | 'vocab' | 'kana') {
  const len = Array.from(text).length
  // Base = điện thoại (gọn lại), md: trở lên giữ nguyên cỡ desktop như bản v0.
  if (kind === 'kanji' || (kind === 'vocab' && len === 1)) return 'text-[72px] md:text-[140px]'
  if (kind === 'vocab') {
    if (len <= 2) return 'text-[54px] md:text-[96px]'
    if (len <= 3) return 'text-[46px] md:text-[84px]'
    return 'text-[38px] md:text-[64px]'
  }
  if (len <= 4) return 'text-[28px] md:text-[48px]'
  return 'text-[24px] md:text-[40px]'
}
