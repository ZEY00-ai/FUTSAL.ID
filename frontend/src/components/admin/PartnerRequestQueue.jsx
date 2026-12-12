import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { formatDateShort } from '../../utils/format'

const STATUS = { pending: ['MENUNGGU', 'outline'], approved: ['DISETUJUI', 'lime'], rejected: ['DITOLAK', 'muted'] }

export default function PartnerRequestQueue({ requests, onDecide }) {
  const sorted = [...requests].sort((a, b) => (a.status === 'pending' ? -1 : 1) - (b.status === 'pending' ? -1 : 1))
  if (!sorted.length) return <p className="font-body text-body-md text-on-surface-variant border-2 border-dashed border-outline p-gutter-lg">Belum ada pengajuan mitra.</p>
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md">
      {sorted.map((r) => (
        <Card key={r.id} variant={r.status === 'pending' ? 'elevated' : 'plain'} className="flex flex-col gap-gutter-sm">
          <header className="flex items-start justify-between gap-gutter-sm">
            <div className="flex flex-col min-w-0">
              <span className="font-mono text-label-sm text-on-surface-variant">{r.ticket} • {formatDateShort(r.date)}</span>
              <h3 className="font-headline text-headline-sm uppercase text-on-surface truncate">{r.venueName}</h3>
            </div>
            <Badge variant={STATUS[r.status][1]}>{STATUS[r.status][0]}</Badge>
          </header>
          <dl className="grid grid-cols-2 gap-gutter-xs font-mono text-label-sm">
            {[['PENGELOLA', r.ownerName], ['WHATSAPP', r.phone], ['KOTA', r.city], ['LAPANGAN', `${r.courts} • ${r.floors.join('/')}`]].map(([k, v]) => (
              <div key={k} className="bg-surface border border-outline p-gutter-xs"><dt className="text-on-surface-variant">{k}</dt><dd className="text-on-surface break-words">{v}</dd></div>
            ))}
          </dl>
          <p className="font-body text-body-md text-on-surface-variant">{r.address}</p>
          {r.status === 'pending' && (
            <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-sm border-t-2 border-outline">
              <Button onClick={() => onDecide(r.id, 'approved')}>SETUJUI</Button>
              <Button variant="outlineDanger" onClick={() => onDecide(r.id, 'rejected')}>TOLAK</Button>
            </div>
          )}
        </Card>
      ))}
    </div>
  )
}