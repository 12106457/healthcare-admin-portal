import { type PropsWithChildren, type TableHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

interface TableProps extends TableHTMLAttributes<HTMLTableElement> {}

export const Table = ({
  className,
  children,
  ...props
}: PropsWithChildren<TableProps>) => {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className={cn('min-w-full text-left text-sm', className)} {...props}>
        {children}
      </table>
    </div>
  )
}
