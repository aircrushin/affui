import { cn } from '../lib/utils'

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  hoverEffect?: boolean
  variant?: 'default' | 'subtle' | 'strong'
}

export function GlassCard({
  children,
  className,
  hoverEffect = true,
  variant = 'default',
  ...props
}: GlassCardProps) {
  const variants = {
    default: 'backdrop-blur-md bg-white/25 border border-white/35 shadow-lg',
    subtle: 'backdrop-blur-sm bg-white/10 border border-white/20 shadow-md',
    strong: 'backdrop-blur-xl bg-white/35 border border-white/45 shadow-xl',
  }

  return (
    <div
      className={cn(
        'rounded-xl p-6 transition-all duration-300',
        variants[variant],
        hoverEffect &&
          'hover:bg-white/40 hover:-translate-y-1 hover:shadow-2xl cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
