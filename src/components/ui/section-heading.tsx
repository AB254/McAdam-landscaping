import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  label?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  dark?: boolean
  className?: string
}

export function SectionHeading({
  label,
  title,
  subtitle,
  align = 'center',
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'mb-12',
        align === 'center' && 'text-center',
        className
      )}
    >
      {label && (
        <span
          className={cn(
            'inline-block text-xs font-bold tracking-[0.2em] uppercase mb-3 font-label',
            dark ? 'text-sage' : 'text-moss'
          )}
        >
          {label}
        </span>
      )}

      <h2
        className={cn(
          'text-3xl md:text-4xl lg:text-5xl font-bold leading-tight font-display',
          dark ? 'text-white' : 'text-charcoal'
        )}
      >
        {title}
      </h2>

      {/* Decorative line */}
      <div
        className={cn(
          'mt-4 h-1 w-16 rounded-full',
          align === 'center' && 'mx-auto',
          dark ? 'bg-sage' : 'bg-moss'
        )}
      />

      {subtitle && (
        <p
          className={cn(
            'mt-4 text-lg max-w-2xl leading-relaxed',
            align === 'center' && 'mx-auto',
            dark ? 'text-clay' : 'text-stone'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
