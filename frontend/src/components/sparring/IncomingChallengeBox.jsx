import Card from '../ui/Card'
import Button from '../ui/Button'
import Badge from '../ui/Badge'

export default function IncomingChallengeBox({ challenges, onRespond }) {
  const pending = challenges.filter((c) => c.status === 'pending').length
  return (
    <Card variant="white" padding="none">
      <header className="flex items-center justify-between gap-gutter-sm p-gutter-md border-b-2 border-outline">
        <h2 className="font-headline text-headline-sm uppercase text-on-surface">TANTANGAN MASUK</h2>
        <Badge variant={pending ? 'error' : 'muted'}>{pending} MENUNGGU</Badge>
      </header>
      {challenges.length === 0 ? (
        <p className="p-gutter-md font-body text-body-md text-on-surface-variant">Belum ada tantangan. Posting jadwal agar tim lain bisa menantang.</p>
      ) : (
        <ul>
          {challenges.map((c, i) => (
            <li key={c.id} className={`p-gutter-md flex flex-col gap-gutter-sm ${i > 0 ? 'border-t-2 border-outline' : ''}`}>
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-headline text-headline-sm uppercase text-on-surface">{c.fromTeam}</span>
                <Badge variant="muted">{c.level}</Badge>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">“{c.message}”</p>
              {c.status === 'pending' ? (
                <div className="grid grid-cols-2 gap-gutter-sm">
                  <Button onClick={() => onRespond(c, 'accept')}>TERIMA</Button>
                  <Button variant="outlineDanger" onClick={() => onRespond(c, 'reject')}>TOLAK</Button>
                </div>
              ) : (
                <Badge variant={c.status === 'accepted' ? 'lime' : 'muted'}>{c.status === 'accepted' ? 'DITERIMA • HUBUNGI KAPTEN VIA WA' : 'DITOLAK'}</Badge>
              )}
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}