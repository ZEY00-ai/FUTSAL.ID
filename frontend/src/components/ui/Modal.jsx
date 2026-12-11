import { useEffect } from 'react'
import Icon from './Icon'

export default function Modal({ open, onClose, title, eyebrow, children, footer }) {
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && onClose?.()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-obsidian/90 p-0 sm:p-gutter-md" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onMouseDown={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[92vh] overflow-y-auto bg-surface-container border-2 border-primary rounded-sm brutal-shadow-lime flex flex-col"
      >
        <header className="flex items-start justify-between gap-gutter-md p-gutter-md border-b-2 border-outline">
          <div className="flex flex-col gap-gutter-xs">
            {eyebrow && <span className="font-mono text-label-sm text-primary uppercase">{eyebrow}</span>}
            <h2 className="font-headline text-headline-sm uppercase text-on-surface">{title}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Tutup" className="border-2 border-outline text-on-surface-variant hover:text-primary hover:border-primary p-gutter-xs">
            <Icon name="close" />
          </button>
        </header>
        <div className="p-gutter-md flex flex-col gap-gutter-md">{children}</div>
        {footer && <footer className="p-gutter-md border-t-2 border-outline flex flex-wrap gap-gutter-sm justify-end">{footer}</footer>}
      </div>
    </div>
  )
}