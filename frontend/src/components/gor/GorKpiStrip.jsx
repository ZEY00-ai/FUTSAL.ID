import Card from '../ui/Card'

export default function GorKpiStrip({ items }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-sm">
      {items.map((k) => (
        <Card key={k.label} variant={k.tone === 'lime' ? 'lime' : 'plain'} padding="md" className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">{k.label}</span>
          <span className="font-mono text-headline-md tabular-nums text-on-surface">{k.value}</span>
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">{k.sub}</span>
        </Card>
      ))}
    </div>
  )
}