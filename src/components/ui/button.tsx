'use client'

import { forwardRef, ButtonHTMLAttributes, ReactNode } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
  href?: string
  shimmer?: boolean
}

const variantStyles: Record<string, string> = {
  primary:
    'bg-pine text-white hover:bg-forest border border-transparent shadow-sm hover:shadow-md',
  secondary:
    'bg-transparent text-pine border-2 border-pine hover:bg-mint hover:text-forest',
  ghost:
    'bg-transparent text-graphite hover:bg-sand border border-transparent',
}

const sizeStyles: Record<string, string> = {
  sm: 'px-4 py-1.5 text-sm rounded-md',
  md: 'px-6 py-2.5 text-base rounded-lg',
  lg: 'px-8 py-3.5 text-lg rounded-lg',
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      shimmer = false,
      href,
      children,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const classes = cn(
      'inline-flex items-center justify-center font-semibold',
      'transition-all duration-200 ease-out',
      'hover:-translate-y-0.5 active:translate-y-0',
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine',
      'disabled:opacity-50 disabled:pointer-events-none',
      'cursor-pointer select-none',
      variantStyles[variant],
      sizeStyles[size],
      shimmer && 'btn-shimmer relative overflow-hidden',
      className
    )

    if (href && !disabled) {
      return (
        <Link href={href} className={classes}>
          {shimmer && <span className="btn-shimmer-overlay" />}
          {children}
        </Link>
      )
    }

    return (
      <button
        ref={ref}
        className={classes}
        disabled={disabled}
        {...props}
      >
        {shimmer && <span className="btn-shimmer-overlay" />}
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export { Button }
export type { ButtonProps }
