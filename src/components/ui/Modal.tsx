import {
  memo,
  useEffect,
  useId,
  useRef,
  type MouseEvent,
  type PropsWithChildren,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../utils/cn'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  footer?: ReactNode
  className?: string
}

export const Modal = memo(
  ({
    isOpen,
    onClose,
    title,
    footer,
    className,
    children,
  }: PropsWithChildren<ModalProps>) => {
    const titleId = useId()
    const contentRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
      if (!isOpen) {
        return
      }

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          onClose()
        }
      }

      document.addEventListener('keydown', handleKeyDown)
      const previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'

      return () => {
        document.removeEventListener('keydown', handleKeyDown)
        document.body.style.overflow = previousOverflow
      }
    }, [isOpen, onClose])

    if (!isOpen) {
      return null
    }

    const handleOverlayClick = (event: MouseEvent<HTMLDivElement>) => {
      if (event.target === event.currentTarget) {
        onClose()
      }
    }

    return createPortal(
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
        role="presentation"
        onClick={handleOverlayClick}
      >
        <div
          ref={contentRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className={cn(
            'w-full max-w-2xl rounded-xl border border-slate-200 bg-white shadow-xl',
            className,
          )}
        >
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <h2 id={titleId} className="text-lg font-semibold text-slate-900">
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-slate-300 px-2 py-1 text-sm text-slate-700 transition hover:bg-slate-100"
              aria-label="Close modal"
            >
              X
            </button>
          </div>

          <div className="max-h-[70vh] overflow-y-auto px-5 py-4">{children}</div>

          {footer && <div className="border-t border-slate-200 px-5 py-4">{footer}</div>}
        </div>
      </div>,
      document.body,
    )
  },
)

Modal.displayName = 'Modal'
