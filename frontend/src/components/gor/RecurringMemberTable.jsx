import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { DAY_LABEL } from '../../data/mockGor'
import { formatHour, formatRupiah } from '../../utils/format'

export default function RecurringMemberTable({ members, readOnly, onMarkPaid }) {
  const due = members.filter((m) => m.status === 'jatuh_tempo').length
  return (
    <Card variant="plain" padding="none">
      <header className="flex flex-wrap items-center justify-between gap-gutter-sm p-gutter-md border-b-2 border-outline">
        <h2 className="font-headline text-headline-sm uppercase text-on-surface">MEMBER RUTIN ({members.length})</h2>
        <div className="flex gap-gutter-xs">
          {readOnly && <Badge variant="muted">HANYA LIHAT</Badge>}
          <Badge variant={due ? 'error' : 'lime'}>{due} JATUH TEMPO</Badge>
        </div>
      </header>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left">
          <thead>
            <tr className="font-mono text-label-sm text-on-surface-variant uppercase border-b-2 border-outline">
              {['Member', 'Jadwal', 'Lapangan', 'Iuran / Bulan', 'Status', ''].map((h) => <th key={h} className="px-gutter-md py-gutter-sm font-normal">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {members.map((m) => (
              <tr key={m.id} className="border-t border-outline">
                <td className="px-gutter-md py-gutter-sm"><span className="block font-body text-body-md text-on-surface">{m.name}</span><span className="font-mono text-label-sm text-on-surface-variant">{m.phone}</span></td>
                <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm tabular-nums text-on-surface">{DAY_LABEL[m.day]} {formatHour(m.start)}-{formatHour(m.end)}</td>
                <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm text-on-surface-variant">{m.courtName}</td>
                <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm tabular-nums text-on-surface">{formatRupiah(m.monthlyFee)}</td>
                <td className="px-gutter-md py-gutter-sm"><Badge variant={m.status === 'lunas' ? 'lime' : 'error'}>{m.status === 'lunas' ? 'LUNAS' : 'JATUH TEMPO'}</Badge></td>
                <td className="px-gutter-md py-gutter-sm text-right">{!readOnly && m.status !== 'lunas' && <Button size="sm" onClick={() => onMarkPaid(m.id)}>TANDAI LUNAS</Button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}