import Card from '../ui/Card'
import Badge from '../ui/Badge'

const stats = [
  { v: '18', l: 'GOL', hot: true },
  { v: '11', l: 'ASSIST' },
  { v: '4x', l: 'MOTM' },
]

export default function HeroPlayerCardPreview() {
  return (
    <Card variant="lime" className="pitch-grid-bg lg:ml-gutter-xl flex flex-col gap-gutter-md">
      <header className="flex items-start justify-between gap-gutter-sm">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">KOTA PADANG • MUSIM 01</span>
          <h2 className="font-display text-headline-md uppercase text-on-surface">RAKA PRATAMA</h2>
        </div>
        <Badge variant="lime" className="shrink-0">FLANK</Badge>
      </header>
      <div className="grid grid-cols-3 gap-gutter-sm">
        {stats.map((s) => (
          <div key={s.l} className="bg-surface border-2 border-outline p-gutter-sm flex flex-col items-center justify-center">
            <span className={`font-mono text-mono-md tabular-nums ${s.hot ? 'text-primary' : 'text-on-surface'}`}>{s.v}</span>
            <span className="font-mono text-label-sm text-on-surface-variant uppercase">{s.l}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}