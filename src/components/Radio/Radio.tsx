import { forwardRef, useId } from 'react'
import type { InputHTMLAttributes, ReactNode } from 'react'

export type RadioSize = 'sm' | 'md'

export interface RadioProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  name: string
  value: string
  label?: ReactNode
  size?: RadioSize
  className?: string
}

const OUTER_SIZE: Record<RadioSize, string> = {
  md: 'size-6',
  sm: 'size-4',
}

const RING_SIZE: Record<RadioSize, string> = {
  md: 'size-4',
  sm: 'size-3',
}

const DOT_INSET: Record<RadioSize, string> = {
  md: 'peer-checked:shadow-[inset_0_0_0_4px_currentColor]',
  sm: 'peer-checked:shadow-[inset_0_0_0_3px_currentColor]',
}

const LABEL_TEXT: Record<RadioSize, string> = {
  md: 'text-sm leading-5',
  sm: 'text-xs leading-4',
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  (
    { id, label, size = 'md', disabled, className, ...inputProps },
    ref,
  ) => {
    const generatedId = useId()
    const inputId = id ?? generatedId

    return (
      <label
        htmlFor={inputId}
        className={[
          'font-body inline-flex items-center gap-2',
          disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <span
          className={`relative inline-flex shrink-0 items-center justify-center rounded-full ${OUTER_SIZE[size]}`}
        >
          <input
            ref={ref}
            id={inputId}
            type="radio"
            disabled={disabled}
            className="peer absolute inset-0 z-10 h-full w-full cursor-pointer appearance-none disabled:cursor-not-allowed"
            {...inputProps}
          />
          {!disabled && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full transition-colors duration-150 peer-hover:bg-radio-bg-hovered peer-focus-visible:bg-radio-bg-focused"
            />
          )}
          <span
            aria-hidden="true"
            className={[
              'pointer-events-none relative rounded-full border-[1.5px]',
              RING_SIZE[size],
              disabled
                ? 'border-radio-border-disabled text-radio-border-disabled'
                : 'border-radio-border text-radio-border-selected peer-checked:border-radio-border-selected',
              DOT_INSET[size],
            ].join(' ')}
          />
        </span>
        {label && (
          <span
            className={[
              LABEL_TEXT[size],
              disabled ? 'text-radio-text-disabled' : 'text-radio-text',
            ].join(' ')}
          >
            {label}
          </span>
        )}
      </label>
    )
  },
)

Radio.displayName = 'Radio'
