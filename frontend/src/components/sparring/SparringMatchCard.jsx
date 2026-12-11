import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import { formatDateShort, formatRupiah } from '../../utils/format'

export default function SparringMatchCard({ post, challenged, onChallenge, busy }) {
  const matched = post.status === 'matched'
  return (
    <Card variant={post.mine ? 'lime' : 'elevated'} className="flex flex-col gap-gutter-md h-full">
      <header className="flex items-start justify-between gap-gutter-sm">
        <div className="flex flex-col gap-gutter-xs min-w-0">
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">{post.city} • {post.level}</span>
          <h3 className="font-headline text-headline-md uppercase text-on-surface truncate">{post.teamName}</h3>
        </div>
        {post.verifiedCourt ? (
          <Badge variant="lime"><Icon name="verified" className="text-label-md mr-gutter-xs" />TERVERIFIKASI</Badge>
        ) : (
          <Badge variant="muted">LAPANGAN UMUM</Badge>
        )}
      </header>

      <div className="grid grid-cols-2 gap-gutter-sm">
        <div className="bg-surface border-2 border-outline p-gutter-sm flex flex-col">
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">JADWAL</span>
          <span className="font-mono text-mono-sm text-on-surface tabular-nums">{formatDateShort(post.dateISO)}</span>
          <span className="font-mono text-mono-sm text-primary tabular-nums">{post.time}</span>
        </div>
        <div className="bg-surface border-2 border-outline p-gutter-sm flex flex-col">
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">SKEMA • {post.scheme}</span>
          <span className="font-mono text-mono-md text-on-surface tabular-nums">{formatRupiah(post.fee)}</span>
          <span className="font-mono text-label-sm text-on-surface-variant">{post.scheme === '50:50' ? 'DIBAGI DUA TIM' : 'YANG KALAH BAYAR'}</span>
        </div>
      </div>

      <p className="flex items-start gap-gutter-xs font-body text-body-md text-on-surface-variant">
        <Icon name="location_on" className="text-title-md shrink-0" /> {post.venueName} • {post.courtName}
      </p>

      <footer className="mt-auto pt-gutter-sm border-t-2 border-outline">
        {post.mine ? (
          <Badge variant={matched ? 'white' : 'lime'}>{matched ? 'SUDAH DAPAT LAWAN' : 'JADWALMU • MENUNGGU TANTANGAN'}</Badge>
        ) : matched ? (
          <Badge variant="muted">SUDAH TERISI</Badge>
        ) : challenged ? (
          <Badge variant="outline">MENUNGGU JAWABAN KAPTEN</Badge>
        ) : (
          <Button full onClick={() => onChallenge(post)} disabled={busy}>TANTANG TIM INI →</Button>
        )}
      </footer>
    </Card>
  )
}