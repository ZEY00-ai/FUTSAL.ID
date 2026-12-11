import { Link } from 'react-router-dom'
import { cx } from '../../utils/format'

const variants = {
  primary:
    'bg-primary text-on-primary border-obsidian brutal-shadow-white hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none',
  secondary: 'bg-surface text-on-surface border-outline-bright hover:bg-surface-container',
  danger: 'bg-error text-on-error border-obsidian hover:translate-y-[1px]',
  outlineDanger: 'bg-surface-container text-error border-error hover:bg-surface-container-high',
  dark: 'bg-obsidian text-on-surface border-obsidian brutal-shadow-dark hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none',
  ghost: 'bg-transparent text-on-surface-variant border-outline hover:text-primary hover:border-primary',
}

const sizes = {
  sm: 'px-gutter-sm py-gutter-xs text-label-md',
  md: 'px-gutter-md py-gutter-sm text-label-lg',
  lg: 'px-gutter-lg py-gutter-md text-label-lg',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  to,
  href,
  full = false,
  className = '',
  children,
  ...rest
}) {
  const cls = cx(
    'inline-flex items-center justify-center gap-gutter-xs border-2 rounded-sm font-label uppercase',
    'transition-all duration-state-change ease-state-change disabled:opacity-40 disabled:pointer-events-none',
    variants[variant],
    sizes[size],
    full && 'w-full',
    className,
  )
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>
  return <button type="button" className={cls} {...rest}>{children}</button>
}