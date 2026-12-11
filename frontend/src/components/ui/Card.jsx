import { cx } from '../../utils/format'

const variants = {
  plain: 'bg-surface-container border-outline',
  elevated: 'bg-surface-container border-outline brutal-shadow-ash',
  lime: 'bg-surface-container border-primary brutal-shadow-lime',
  white: 'bg-surface-container border-outline-bright brutal-shadow-white',
  red: 'bg-surface-container border-error brutal-shadow-red',
  inset: 'bg-surface border-outline',
}

const paddings = { none: '', sm: 'p-gutter-sm', md: 'p-gutter-md', lg: 'p-gutter-lg', xl: 'p-gutter-xl' }

export default function Card({ variant = 'plain', padding = 'md', as: Tag = 'article', className = '', children, ...rest }) {
  return (
    <Tag className={cx('border-2 rounded-sm', variants[variant], paddings[padding], className)} {...rest}>
      {children}
    </Tag>
  )
}