import Card from '../ui/Card'
import Badge from '../ui/Badge'

export default function RuleCardItem({ number, eyebrow, title, badge, rules }) {
  return (
    <Card variant="elevated" padding="lg" className="flex flex-col gap-gutter-lg">
      <header className="flex flex-wrap items-start justify-between gap-gutter-md">
        <div className="flex items-start gap-gutter-md">
          <span className="font-mono text-mono-lg text-primary tabular-nums">{number}</span>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-md text-on-surface-variant uppercase">{eyebrow}</span>
            <h2 className="font-headline text-headline-md uppercase text-on-surface">{title}</h2>
          </div>
        </div>
        {badge && <Badge variant="error">{badge}</Badge>}
      </header>
      <ul className="flex flex-col">
        {rules.map((r, i) => (
          <li key={r} className={`flex items-start gap-gutter-md py-gutter-md ${i > 0 ? 'border-t border-outline' : 'border-t-2 border-outline'}`}>
            <span className="font-mono text-label-md text-primary tabular-nums shrink-0">{number.replace(/^0/, '')}.{i + 1}</span>
            <span className="font-body text-body-md text-on-surface">{r}</span>
          </li>
        ))}
      </ul>
    </Card>
  )
}