import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { formatDateShort } from '../../utils/format'

const OUT = { open: ['BARU', 'error'], removed: ['DIHAPUS', 'muted'], dismissed: ['DITOLAK', 'muted'] }

export default function ModerationQueue({ reports, onResolve }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md">
      {reports.map((r) => (
        <Card key={r.id} variant={r.status === 'open' ? 'red' : 'plain'} className="flex flex-col gap-gutter-sm">
          <header className="flex items-start justify-between gap-gutter-sm">
            <div className="flex flex-col min-w-0"><span className="font-mono text-label-sm text-on-surface-variant">{r.type} • {formatDateShort(r.date)}</span><h3 className="font-headline text-headline-sm uppercase text-on-surface">{r.title}</h3></div>
            <Badge variant={OUT[r.status][1]}>{OUT[r.status][0]}</Badge>
          </header>
          <p className="font-body text-body-md text-on-surface-variant">“{r.reason}”</p>
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">PELAPOR: {r.reporter}</span>
          {r.status === 'open' && (
            <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-sm border-t-2 border-outline">
              <Button variant="danger" onClick={() => onResolve(r.id, 'removed')}>{r.type === 'MABAR' ? 'HAPUS SESI' : 'HAPUS POSTINGAN'}</Button>
              <Button variant="secondary" onClick={() => onResolve(r.id, 'dismissed')}>TOLAK LAPORAN</Button>
            </div>
          )}
        </Card>
      ))}
    </div>
  )
}