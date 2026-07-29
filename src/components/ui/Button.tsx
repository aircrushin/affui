import { cva, type VariantProps } from 'class-variance-authority'
import { Link } from '@tanstack/react-router'
import { cn } from '../../lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold tracking-tight transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]',
  {
    variants: {
      variant: {
        primary:
          'bg-primary text-primary-foreground shadow-[0_12px_32px_-16px_rgba(12,18,16,0.55)] hover:bg-primary/90 hover:-translate-y-0.5',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        outline:
          'border-2 border-foreground/15 bg-transparent hover:border-foreground/35 hover:bg-foreground/5',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'text-primary underline-offset-4 hover:underline',
        voltage:
          'bg-[var(--voltage)] text-[var(--ink)] shadow-[0_16px_40px_-18px_rgba(180,230,40,0.85)] hover:brightness-105 hover:-translate-y-0.5',
        gradient:
          'bg-linear-to-r from-[var(--voltage)] to-teal-300 text-[var(--ink)] shadow-lg hover:shadow-xl hover:-translate-y-0.5',
      },
      size: {
        sm: 'h-9 px-3 text-xs',
        md: 'h-10 px-4',
        lg: 'h-12 px-6 text-base',
        xl: 'h-14 px-8 text-lg font-bold',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  to?: string
}

export function Button({ className, variant, size, to, ...props }: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size, className }))

  if (to) {
    return (
      <Link to={to} className={classes}>
        {props.children}
      </Link>
    )
  }

  return <button className={classes} {...props} />
}
