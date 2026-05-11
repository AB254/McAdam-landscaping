import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  /** Use a darker background for contrast sections. */
  variant?: 'default' | 'sand'
}

export function Card({
  children,
  className,
  hover = false,
  variant = 'default',
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-sand shadow-sm overflow-hidden',
        variant === 'default' && 'bg-white',
        variant === 'sand' && 'bg-cream',
        hover &&
          'transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg',
        className
      )}
    >
      {children}
    </div>
  )
}

export function CardHeader({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn('px-6 pt-6', className)}>
      {children}
    </div>
  )
}

export function CardBody({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn('px-6 py-4', className)}>
      {children}
    </div>
  )
}

export function CardFooter({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn('px-6 pb-6 pt-2', className)}>
      {children}
    </div>
  )
}
