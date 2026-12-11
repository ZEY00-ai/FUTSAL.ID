import { cx } from '../../utils/format'

const base =
  'w-full bg-surface text-on-surface border-2 border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-md placeholder:text-on-surface-variant focus:border-primary focus:outline-none'

export default function Input({ label, id, as = 'input', prefix, error, hint, className = '', children, ...rest }) {
  const Tag = as
  const field =
    as === 'select' ? (
      <select id={id} className={cx(base, className)} {...rest}>{children}</select>
    ) : (
      <Tag id={id} className={cx(base, prefix && 'border-l-0', className)} {...rest} />
    )
  return (
    <div className="flex flex-col gap-gutter-xs">
      {label && (
        <label htmlFor={id} className="font-mono text-label-md text-on-surface-variant uppercase">
          {label}
        </label>
      )}
      {prefix ? (
        <div className="flex items-stretch">
          <span className="flex items-center bg-surface-container-high border-2 border-outline border-r-0 px-gutter-md font-mono text-mono-sm text-on-surface">
            {prefix}
          </span>
          {field}
        </div>
      ) : (
        field
      )}
      {hint && !error && <span className="font-body text-label-sm text-on-surface-variant">{hint}</span>}
      {error && <span role="alert" className="font-mono text-label-sm text-error uppercase">{error}</span>}
    </div>
  )
}