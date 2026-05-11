'use client'

import {
  forwardRef,
  InputHTMLAttributes,
  TextareaHTMLAttributes,
  SelectHTMLAttributes,
  ReactNode,
  useState,
  useId,
} from 'react'
import { cn } from '@/lib/utils'

/* ------------------------------------------------------------------
   Shared styles
   ------------------------------------------------------------------ */

const baseInputStyles = [
  'w-full rounded-lg border bg-white px-4 py-2.5 text-charcoal',
  'border-clay/40 placeholder:text-stone',
  'transition-all duration-200',
  'focus:outline-none focus:ring-2 focus:ring-moss/40 focus:border-moss',
  'disabled:opacity-50 disabled:cursor-not-allowed',
].join(' ')

const errorStyles = 'border-red-500 focus:ring-red-400/40 focus:border-red-500 input-shake'

/* ------------------------------------------------------------------
   Input
   ------------------------------------------------------------------ */

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  floatingLabel?: boolean
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, floatingLabel = false, className, id, ...props }, ref) => {
    const autoId = useId()
    const inputId = id ?? autoId
    const [focused, setFocused] = useState(false)
    const hasValue = props.value !== undefined && props.value !== ''

    if (floatingLabel && label) {
      return (
        <div className={cn('relative', className)}>
          <input
            ref={ref}
            id={inputId}
            className={cn(
              baseInputStyles,
              'peer pt-5 pb-1.5',
              error && errorStyles
            )}
            placeholder=" "
            onFocus={(e) => {
              setFocused(true)
              props.onFocus?.(e)
            }}
            onBlur={(e) => {
              setFocused(false)
              props.onBlur?.(e)
            }}
            {...props}
          />
          <label
            htmlFor={inputId}
            className={cn(
              'absolute left-4 transition-all duration-200 pointer-events-none text-stone',
              focused || hasValue
                ? 'top-1.5 text-xs font-medium text-moss'
                : 'top-1/2 -translate-y-1/2 text-base'
            )}
          >
            {label}
          </label>
          {error && (
            <p className="mt-1 text-sm text-red-600">{error}</p>
          )}
        </div>
      )
    }

    return (
      <div className={className}>
        {label && (
          <label
            htmlFor={inputId}
            className="mb-1.5 block text-sm font-medium text-graphite"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(baseInputStyles, error && errorStyles)}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-red-600">{error}</p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

/* ------------------------------------------------------------------
   Textarea
   ------------------------------------------------------------------ */

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const autoId = useId()
    const textareaId = id ?? autoId

    return (
      <div className={className}>
        {label && (
          <label
            htmlFor={textareaId}
            className="mb-1.5 block text-sm font-medium text-graphite"
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          className={cn(
            baseInputStyles,
            'min-h-[120px] resize-y',
            error && errorStyles
          )}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-red-600">{error}</p>
        )}
      </div>
    )
  }
)

Textarea.displayName = 'Textarea'

/* ------------------------------------------------------------------
   Select
   ------------------------------------------------------------------ */

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  children: ReactNode
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, children, className, id, ...props }, ref) => {
    const autoId = useId()
    const selectId = id ?? autoId

    return (
      <div className={className}>
        {label && (
          <label
            htmlFor={selectId}
            className="mb-1.5 block text-sm font-medium text-graphite"
          >
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          className={cn(
            baseInputStyles,
            'appearance-none bg-[url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2012%2012%22%3E%3Cpath%20fill%3D%22%2378716c%22%20d%3D%22M6%208L1%203h10z%22%2F%3E%3C%2Fsvg%3E")] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10',
            error && errorStyles
          )}
          {...props}
        >
          {children}
        </select>
        {error && (
          <p className="mt-1 text-sm text-red-600">{error}</p>
        )}
      </div>
    )
  }
)

Select.displayName = 'Select'

export { Input, Textarea, Select }
export type { InputProps, TextareaProps, SelectProps }
