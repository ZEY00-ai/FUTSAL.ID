import { cx } from '../../utils/format'

const variants = {
  lime: 'bg-primary text-on-primary border-2 border-obsidian',
  muted: 'bg-surface-container-high text-on-surface-variant border border-outline',
  error: 'bg-error text-on-error',
  outline: 'bg-transparent text-primary border-2 border-primary',
  white: 'bg-off-white text-on-primary border-2 border-obsidian',
}

export default function Badge({ variant = 'lime', className = '', children }) {
  return (
    <span
      role="status"
      className={cx(
        'inline-flex items-center rounded-sm px-gutter-sm py-gutter-xs uppercase font-mono text-label-sm tabular-nums',
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}