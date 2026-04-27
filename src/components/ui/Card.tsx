import { memo, type HTMLAttributes, type PropsWithChildren } from 'react'
import { cn } from '../../utils/cn'

interface CardProps extends HTMLAttributes<HTMLDivElement> {}

export const Card = memo(
  ({ className, children, ...props }: PropsWithChildren<CardProps>) => {
    return (
      <div
        className={cn('rounded-xl border border-slate-200 bg-white p-5', className)}
        {...props}
      >
        {children}
      </div>
    )
  },
)

Card.displayName = 'Card'
