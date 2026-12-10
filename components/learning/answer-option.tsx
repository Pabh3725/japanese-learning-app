import type { ReactNode } from 'react'
import { Check, X } from 'lucide-react'
import type { DisplayKind } from '@/lib/types'
import { cn } from '@/lib/utils'

export type AnswerState = 'idle' | 'selected' | 'correct' | 'incorrect' | 'dimmed'

interface AnswerOptionProps {
  label: string
  kind: DisplayKind
  state: AnswerState
  index: number
  disabled?: boolean
  onSelect: () => void
  /** Nội dung thay cho `label` khi lựa chọn là câu dài (cỡ chữ nhỏ hơn, có furigana…). */
  children?: ReactNode
}

export function AnswerOption({ label, kind, state, index, disabled, onSelect, children }: AnswerOptionProps) {
  const isJapanese = kind !== 'meaning'
  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={disabled}
      aria-pressed={state === 'selected'}
      className={cn(
        'group relative flex min-h-12 w-full items-center justify-center rounded-xl border px-3 py-2 text-center transition-all duration-150 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 md:min-h-16 md:rounded-2xl md:border-2 md:px-4 md:py-3',
        state === 'idle' && 'border-border bg-card hover:border-[#3b4250] hover:bg-secondary active:scale-[0.98]',
        state === 'selected' && 'border-primary bg-primary/10',
        state === 'correct' && 'animate-pop border-success bg-success/10',
        state === 'incorrect' && 'animate-shake border-error bg-error/10',
        state === 'dimmed' && 'border-border bg-card opacity-40',
      )}
    >
      <span
        className={cn(
          'absolute top-1/2 left-3 hidden size-6 -translate-y-1/2 items-center justify-center rounded-md border text-[11px] text-muted-foreground md:flex',
          state === 'selected' ? 'border-primary/50 text-primary' : 'border-border',
        )}
        aria-hidden="true"
      >
        {state === 'correct' ? <Check className="size-3.5 text-success" /> : state === 'incorrect' ? <X className="size-3.5 text-error" /> : index + 1}
      </span>
      {children ? (
        <span className="w-full px-6 text-left md:px-8">{children}</span>
      ) : (
        <span
          lang={isJapanese ? 'ja' : undefined}
          className={cn(
            isJapanese ? 'font-jp' : 'font-medium',
            kind === 'kana' && 'text-[19px] md:text-[28px]',
            kind === 'vocab' && 'text-[21px] md:text-[28px]',
            kind === 'kanji' && 'text-[23px] md:text-[32px]',
            kind === 'meaning' && 'text-[15px] md:text-[22px]',
          )}
        >
          {label}
        </span>
      )}
    </button>
  )
}
