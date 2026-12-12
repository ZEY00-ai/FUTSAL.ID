import Card from '../ui/Card'
import { formatRupiah } from '../../utils/format'

export default function TopVenuesTable({ venues, rateOf }) {
  const rows = [...venues].filter((v) => v.active).sort((a, b) => b.monthlyGmv - a.monthlyGmv).slice(0, 5)
  return (
    <Card variant="plain" padding="none">
      <h2 className="font-headline text-headline-sm uppercase text-on-surface p-gutter-md border-b-2 border-outline">GOR TERATAS BULAN INI</h2>
      <ol>
        {rows.map((v, i) => (
          <li key={v.id} className="grid grid-cols-[32px_1fr_auto] items-center gap-gutter-sm px-gutter-md py-gutter-sm border-t border-outline first:border-t-0">
            <span className={`font-mono text-mono-md tabular-nums ${i === 0 ? 'text-primary' : 'text-on-surface-variant'}`}>{i + 1}</span>
            <span className="flex flex-col min-w-0"><span className="font-body text-body-md text-on-surface truncate">{v.name}</span><span className="font-mono text-label-sm text-on-surface-variant">{v.monthlyBookings} BOOKING • {v.city}</span></span>
            <span className="flex flex-col items-end"><span className="font-mono text-mono-sm tabular-nums text-on-surface">{formatRupiah(v.monthlyGmv)}</span><span className="font-mono text-label-sm text-primary tabular-nums">KOMISI {formatRupiah(Math.round((v.monthlyGmv * rateOf(v)) / 100))}</span></span>
          </li>
        ))}
      </ol>
    </Card>
  )
}