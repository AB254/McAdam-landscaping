import { cn } from '@/lib/utils'

interface SkeletonProps {
  shape?: 'text' | 'circle' | 'card' | 'image'
  className?: string
  width?: string
  height?: string
}

const shapeStyles: Record<string, string> = {
  text: 'h-4 w-full rounded',
  circle: 'h-12 w-12 rounded-full',
  card: 'h-48 w-full rounded-xl',
  image: 'h-64 w-full rounded-lg',
}

export function Skeleton({
  shape = 'text',
  className,
  width,
  height,
}: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse bg-sand',
        shapeStyles[shape],
        className
      )}
      style={{ width, height }}
      aria-hidden="true"
    />
  )
}

/** Convenience: renders multiple text skeletons to simulate a paragraph. */
export function SkeletonGroup({
  lines = 3,
  className,
}: {
  lines?: number
  className?: string
}) {
  return (
    <div className={cn('space-y-3', className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          shape="text"
          className={i === lines - 1 ? 'w-2/3' : undefined}
        />
      ))}
    </div>
  )
}
