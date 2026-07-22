import { forwardRef, useEffect, useId, useRef } from 'react'
import type { InputHTMLAttributes, ReactNode } from 'react'

export type CheckboxSize = 'sm' | 'md'

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: ReactNode
  indeterminate?: boolean
  size?: CheckboxSize
  className?: string
}

const OUTER_SIZE: Record<CheckboxSize, string> = {
  md: 'size-6',
  sm: 'size-4',
}

const BOX_SIZE: Record<CheckboxSize, string> = {
  md: 'size-4 rounded-xs',
  sm: 'size-3 rounded-[1px]',
}

const ICON_VIEWBOX: Record<CheckboxSize, string> = {
  md: '0 0 24 24',
  sm: '0 0 16 16',
}

const CHECK_PATH: Record<CheckboxSize, string> = {
  md: 'M18.2222 4H5.77778C4.79111 4 4 4.8 4 5.77778V18.2222C4 19.2 4.79111 20 5.77778 20H18.2222C19.2089 20 20 19.2 20 18.2222V5.77778C20 4.8 19.2089 4 18.2222 4ZM10.2222 16.4444L5.77778 12L7.03111 10.7467L10.2222 13.9289L16.9689 7.18222L18.2222 8.44444L10.2222 16.4444Z',
  sm: 'M12.1481 2.66667H3.85181C3.19403 2.66667 2.66663 3.2 2.66663 3.85185V12.1481C2.66663 12.8 3.19403 13.3333 3.85181 13.3333H12.1481C12.8059 13.3333 13.3333 12.8 13.3333 12.1481V3.85185C13.3333 3.2 12.8059 2.66667 12.1481 2.66667ZM6.81477 10.963L3.85181 8L4.68737 7.16445L6.81477 9.28593L11.3126 4.78815L12.1481 5.62963L6.81477 10.963Z',
}

const LABEL_TEXT: Record<CheckboxSize, string> = {
  md: 'text-sm leading-5',
  sm: 'text-xs leading-4',
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    { id, label, size = 'md', indeterminate = false, disabled, className, ...inputProps },
    ref,
  ) => {
    const generatedId = useId()
    const inputId = id ?? generatedId
    const internalRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
      if (internalRef.current) {
        internalRef.current.indeterminate = indeterminate
      }
    }, [indeterminate])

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
            ref={(node) => {
              internalRef.current = node
              if (typeof ref === 'function') ref(node)
              else if (ref) ref.current = node
            }}
            id={inputId}
            type="checkbox"
            disabled={disabled}
            aria-checked={indeterminate ? 'mixed' : undefined}
            className="peer absolute inset-0 z-10 h-full w-full cursor-pointer appearance-none disabled:cursor-not-allowed"
            {...inputProps}
          />
          {!disabled && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full transition-colors duration-150 peer-hover:bg-checkbox-bg-hovered peer-focus-visible:bg-checkbox-bg-focused"
            />
          )}
          <span
            aria-hidden="true"
            className={[
              'pointer-events-none relative border-[1.5px] peer-checked:opacity-0 peer-indeterminate:opacity-0',
              BOX_SIZE[size],
              disabled ? 'border-checkbox-border-disabled' : 'border-checkbox-border',
            ].join(' ')}
          />
          <svg
            aria-hidden="true"
            viewBox={ICON_VIEWBOX[size]}
            className={[
              'pointer-events-none absolute inset-0 h-full w-full opacity-0 peer-checked:opacity-100',
              disabled ? 'fill-checkbox-border-disabled' : 'fill-checkbox-fill-selected',
            ].join(' ')}
          >
            <path d={CHECK_PATH[size]} />
          </svg>
          {indeterminate && !inputProps.checked && (
            <span
              aria-hidden="true"
              className={[
                'pointer-events-none absolute',
                BOX_SIZE[size],
                disabled ? 'bg-checkbox-border-disabled' : 'bg-checkbox-fill-selected',
              ].join(' ')}
            >
              <span className="absolute top-1/2 left-1/2 h-[1.5px] w-2 -translate-x-1/2 -translate-y-1/2 bg-checkbox-text" />
            </span>
          )}
        </span>
        {label && (
          <span
            className={[
              LABEL_TEXT[size],
              disabled ? 'text-checkbox-text-disabled' : 'text-checkbox-text',
            ].join(' ')}
          >
            {label}
          </span>
        )}
      </label>
    )
  },
)

Checkbox.displayName = 'Checkbox'
