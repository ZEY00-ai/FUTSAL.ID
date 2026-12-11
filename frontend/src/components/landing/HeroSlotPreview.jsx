import { useEffect, useState } from 'react'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Icon from '../ui/Icon'
import { formatClock } from '../../utils/format'

export default function HeroSlotPreview() {
  const [left, setLeft] = useState(9 * 60 + 42)

  useEffect(() => {
    const t = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 10 * 60)), 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <Card variant="elevated" className="flex flex-col gap-gutter-sm">
      <header className="flex items-center justify-between gap-gutter-sm pb-gutter-sm border-b-2 border-outline">
        <span className="font-mono text-label-md text-on-surface uppercase">GOR ARENA • LAPANGAN 1 (VINYL)</span>
        <Icon name="grid_view" className="text-primary text-title-md" />
      </header>
      <div className="flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between bg-surface border-2 border-outline px-gutter-md py-gutter-sm">
          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">19:00 - 20:00</span>
          <Badge variant="muted">TERISI</Badge>
        </div>
        <div className="flex items-center justify-between bg-surface border-2 border-error px-gutter-md py-gutter-sm">
          <span className="font-mono text-mono-sm text-on-surface tabular-nums">20:00 - 21:00</span>
          <Badge variant="error">DIKUNCI DP {formatClock(left)}</Badge>
        </div>
        <div className="flex items-center justify-between bg-surface border-2 border-primary px-gutter-md py-gutter-sm">
          <span className="font-mono text-mono-sm text-on-surface tabular-nums">21:00 - 22:00</span>
          <span className="font-mono text-label-md text-primary uppercase tabular-nums">TERSEDIA • RP 200.000</span>
        </div>
      </div>
    </Card>
  )
}