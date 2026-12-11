import { cx } from '../../utils/format'

// tabs: [{ id, label, disabled? }]
export default function Tabs({ tabs, value, onChange, label = 'Tab', className = '', fill = true }) {
  return (
    <div role="tablist" aria-label={label} className={cx('flex flex-wrap gap-gutter-xs', className)}>
      {tabs.map((t) => {
        const active = t.id === value
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={active}
            disabled={t.disabled}
            onClick={() => onChange(t.id)}
            className={cx(
              'border-2 rounded-sm py-gutter-xs px-gutter-sm font-mono text-label-sm uppercase transition-colors duration-state-change disabled:opacity-40 disabled:pointer-events-none',
              fill && 'flex-1',
              active
                ? 'bg-primary text-on-primary border-obsidian'
                : 'bg-surface-container text-on-surface-variant border-outline hover:text-on-surface',
            )}
          >
            {t.label}
          </button>
        )
      })}
    </div>
  )
}