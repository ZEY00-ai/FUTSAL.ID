import { useMemo, useState } from 'react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import { addDays, formatDateShort, formatRupiah, toISODate } from '../../utils/format'

const TYPES = ['DP ONLINE', 'KASIR', 'MEMBER']

export default function FinancialSummaryPanel({ transactions }) {
  const [days, setDays] = useState(7)
  const today = toISODate()
  const from = addDays(today, -(days - 1))
  const list = useMemo(() => transactions.filter((t) => t.date >= from && t.date <= today).sort((a, b) => (a.date < b.date ? 1 : -1)), [transactions, from, today])
  const total = list.reduce((a, t) => a + t.amount, 0)
  const byType = TYPES.map((t) => [t, list.filter((x) => x.type === t).reduce((a, x) => a + x.amount, 0)])
  const max = Math.max(1, ...byType.map(([, v]) => v))

  const exportCsv = () => {
    const rows = [['tanggal', 'jenis', 'keterangan', 'metode', 'jumlah'], ...list.map((t) => [t.date, t.type, t.desc, t.method, t.amount])]
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    const a = document.createElement('a'); a.href = url; a.download = `laporan-lapang-${from}_${today}.csv`; a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex flex-col gap-gutter-lg">
      <Card variant="lime" padding="lg" className="flex flex-col gap-gutter-md">
        <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <span className="font-mono text-label-md text-primary uppercase">[ LAPORAN KEUANGAN ]</span>
          <div role="group" aria-label="Rentang" className="flex gap-gutter-xs">
            {[1, 7].map((n) => (
              <button key={n} type="button" aria-pressed={days === n} onClick={() => setDays(n)}
                className={`border-2 px-gutter-md py-gutter-xs font-mono text-label-sm uppercase ${days === n ? 'bg-primary text-on-primary border-obsidian' : 'bg-surface text-on-surface border-outline'}`}>{n === 1 ? 'HARI INI' : '7 HARI'}</button>
            ))}
          </div>
        </header>
        <div className="flex flex-col"><span className="font-mono text-label-sm text-on-surface-variant uppercase">TOTAL PEMASUKAN</span><span className="font-mono text-display-lg-mobile tabular-nums text-on-surface" data-testid="total">{formatRupiah(total)}</span></div>
        <div className="flex flex-col gap-gutter-sm">
          {byType.map(([t, v]) => (
            <div key={t} className="flex items-center gap-gutter-sm">
              <span className="font-mono text-label-sm text-on-surface-variant uppercase w-24">{t}</span>
              <div className="flex-1 h-4 bg-surface border border-outline"><div className="h-full bg-primary" style={{ width: `${(v / max) * 100}%` }} /></div>
              <span className="font-mono text-label-sm tabular-nums text-on-surface w-28 text-right">{formatRupiah(v)}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card variant="plain" padding="none">
        <header className="flex items-center justify-between gap-gutter-sm p-gutter-md border-b-2 border-outline">
          <h2 className="font-headline text-headline-sm uppercase text-on-surface">RINCIAN ({list.length})</h2>
          <Button size="sm" variant="secondary" onClick={exportCsv}>EKSPOR CSV</Button>
        </header>
        <div className="overflow-x-auto max-h-96 overflow-y-auto">
          <table className="w-full min-w-[520px] text-left">
            <tbody>
              {list.map((t) => (
                <tr key={t.id} className="border-t border-outline first:border-t-0">
                  <td className="px-gutter-md py-gutter-xs font-mono text-label-sm text-on-surface-variant tabular-nums whitespace-nowrap">{formatDateShort(t.date)}</td>
                  <td className="px-gutter-md py-gutter-xs font-mono text-label-sm text-primary whitespace-nowrap">{t.type}</td>
                  <td className="px-gutter-md py-gutter-xs font-body text-body-md text-on-surface">{t.desc}</td>
                  <td className="px-gutter-md py-gutter-xs font-mono text-label-sm text-on-surface-variant">{t.method}</td>
                  <td className="px-gutter-md py-gutter-xs font-mono text-mono-sm tabular-nums text-on-surface text-right whitespace-nowrap">{formatRupiah(t.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}