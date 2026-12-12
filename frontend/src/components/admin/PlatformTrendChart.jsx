import Card from '../ui/Card'
import { formatRupiah } from '../../utils/format'

export default function PlatformTrendChart({ series }) {
  const max = Math.max(1, ...series.map((s) => s.value))
  return (
    <Card variant="plain" padding="lg" className="flex flex-col gap-gutter-md">
      <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <h2 className="font-headline text-headline-sm uppercase text-on-surface">TREN GMV 6 BULAN</h2>
        <span className="font-mono text-label-sm text-on-surface-variant uppercase">NILAI TRANSAKSI BOOKING (MOCK)</span>
      </header>
      <div className="flex items-end gap-gutter-sm h-44" role="img" aria-label="Grafik batang GMV per bulan">
        {series.map((s, i) => (
          <div key={s.label} className="flex-1 flex flex-col items-center justify-end gap-gutter-xs h-full min-w-0">
            <span className="font-mono text-[10px] tabular-nums text-on-surface-variant">{(s.value / 1e6).toFixed(0)}jt</span>
            <div className={`w-full border-2 border-obsidian ${i === series.length - 1 ? 'bg-primary' : 'bg-surface-container-high border-outline'}`} style={{ height: `${(s.value / max) * 100}%` }} title={formatRupiah(s.value)} />
            <span className="font-mono text-[10px] text-on-surface-variant uppercase">{s.label}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}