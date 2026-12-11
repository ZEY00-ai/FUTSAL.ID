import Card from '../ui/Card'
import Button from '../ui/Button'
import Badge from '../ui/Badge'

export default function WaitlistQueueList({ session, meId, isHost, onRemove }) {
  const queue = session.participants.filter((p) => p.status === 'waiting')
  return (
    <Card variant="plain" padding="none">
      <header className="flex items-center justify-between gap-gutter-sm p-gutter-md border-b-2 border-outline">
        <h2 className="font-headline text-headline-sm uppercase text-on-surface">DAFTAR TUNGGU ({queue.length})</h2>
        <Badge variant="muted">AUTO-NAIK</Badge>
      </header>
      {queue.length === 0 ? (
        <p className="p-gutter-md font-body text-body-md text-on-surface-variant">Tidak ada antrean. Pendaftar setelah kuota penuh akan masuk di sini.</p>
      ) : (
        <ol>
          {queue.map((p, i) => (
            <li key={p.id} className={`flex items-center gap-gutter-sm px-gutter-md py-gutter-sm ${i > 0 ? 'border-t border-outline' : ''} ${p.id === meId ? 'bg-surface' : ''}`}>
              <span className="font-mono text-mono-md text-error tabular-nums w-10">#{i + 1}</span>
              <div className="flex-1 flex flex-col">
                <span className="font-body text-body-md text-on-surface">{p.name}{p.id === meId && <span className="font-mono text-label-sm text-primary"> (KAMU)</span>}</span>
                <span className="font-mono text-label-sm text-on-surface-variant">{p.position}</span>
              </div>
              {isHost && <Button size="sm" variant="outlineDanger" onClick={() => onRemove(p.id)}>HAPUS</Button>}
            </li>
          ))}
        </ol>
      )}
    </Card>
  )
}