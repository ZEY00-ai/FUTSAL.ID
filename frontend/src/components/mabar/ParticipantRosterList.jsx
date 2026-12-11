import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { formatRupiah } from '../../utils/format'

const dots = (n) => '●'.repeat(n) + '○'.repeat(5 - n)

function PayBadge({ p }) {
  if (p.paid) return <Badge variant="lime">LUNAS</Badge>
  if (p.proofName) return <Badge variant="white">BUKTI MASUK</Badge>
  return <Badge variant="muted">BELUM BAYAR</Badge>
}

export default function ParticipantRosterList({ session, meId, isHost, onVerify, onRemove, onUpload }) {
  const list = session.participants.filter((p) => p.status === 'confirmed')
  const paidCount = list.filter((p) => p.paid).length

  return (
    <Card variant="elevated" padding="none">
      <header className="flex flex-wrap items-center justify-between gap-gutter-sm p-gutter-md border-b-2 border-outline">
        <h2 className="font-headline text-headline-sm uppercase text-on-surface">PESERTA ({list.length}/{session.quota})</h2>
        <span className="font-mono text-label-sm text-on-surface-variant uppercase tabular-nums">
          TERKUMPUL {formatRupiah(paidCount * session.pricePerPerson)} / {formatRupiah(session.totalCost)}
        </span>
      </header>
      {list.length === 0 ? (
        <p className="p-gutter-lg font-body text-body-md text-on-surface-variant">Belum ada peserta. Bagikan link ke grup WhatsApp.</p>
      ) : (
        <ul>
          {list.map((p, i) => (
            <li key={p.id} className={`flex flex-wrap items-center gap-gutter-sm px-gutter-md py-gutter-sm ${i > 0 ? 'border-t border-outline' : ''} ${p.id === meId ? 'bg-surface border-l-4 border-l-primary' : ''}`}>
              <span className="font-mono text-label-md text-on-surface-variant tabular-nums w-6">{String(i + 1).padStart(2, '0')}</span>
              <div className="flex-1 min-w-[140px] flex flex-col">
                <span className="font-body text-body-md text-on-surface">{p.name}{p.id === meId && <span className="font-mono text-label-sm text-primary"> (KAMU)</span>}{p.phone === session.hostPhone && <span className="font-mono text-label-sm text-on-surface-variant"> • HOST</span>}</span>
                <span className="font-mono text-label-sm text-on-surface-variant">{p.position} • <span className="tracking-widest">{dots(p.skill)}</span></span>
              </div>
              <PayBadge p={p} />
              <div className="flex gap-gutter-xs">
                {p.id === meId && !p.paid && onUpload && <Button size="sm" onClick={onUpload}>BUKTI</Button>}
                {isHost && p.proofName && !p.paid && <Button size="sm" onClick={() => onVerify(p.id, true)}>VERIFIKASI</Button>}
                {isHost && p.paid && p.phone !== session.hostPhone && <Button size="sm" variant="ghost" onClick={() => onVerify(p.id, false)}>BATAL VERIF</Button>}
                {isHost && p.phone !== session.hostPhone && <Button size="sm" variant="outlineDanger" onClick={() => onRemove(p.id)} aria-label={`Keluarkan ${p.name}`}>HAPUS</Button>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}