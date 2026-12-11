import { useState } from 'react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import { shuffleTeams } from '../../services/mabarService'
import { useMabarStore } from '../../store/useMabarStore'

export default function TeamShuffleBoard({ session, isHost }) {
  const setTeams = useMabarStore((s) => s.setTeams)
  const [count, setCount] = useState(session.teamCount || 2)
  const [busy, setBusy] = useState(false)
  const confirmed = session.participants.filter((p) => p.status === 'confirmed')
  const keepers = confirmed.filter((p) => p.position === 'KIPER').length
  const canShuffle = confirmed.length >= count * 2

  const run = async () => {
    setBusy(true)
    const teams = await shuffleTeams(session.participants, count)
    setTeams(session.shortCode, teams, count)
    setBusy(false)
  }

  const teams = session.teams

  return (
    <Card variant="lime" padding="lg" className="flex flex-col gap-gutter-md">
      <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-sm text-primary uppercase">[ BALANCED TEAM SHUFFLE ]</span>
          <h2 className="font-headline text-headline-md uppercase text-on-surface">ACAK TIM SEIMBANG</h2>
        </div>
        <Badge variant="muted">{keepers} KIPER • {confirmed.length} PEMAIN</Badge>
      </header>
      <p className="font-body text-body-md text-on-surface-variant">Kiper dibagi rata ke tiap tim, lalu pemain lain disebar berdasarkan bobot skill agar kekuatan tim berimbang.</p>

      {isHost ? (
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <div role="radiogroup" aria-label="Jumlah tim" className="flex gap-gutter-xs">
            {[2, 3].map((n) => (
              <button key={n} type="button" role="radio" aria-checked={count === n} onClick={() => setCount(n)}
                className={`border-2 px-gutter-md py-gutter-sm font-mono text-label-md uppercase ${count === n ? 'bg-primary text-on-primary border-obsidian' : 'bg-surface text-on-surface border-outline hover:border-primary'}`}>{n} TIM</button>
            ))}
          </div>
          <Button onClick={run} disabled={!canShuffle || busy}>{busy ? 'MENGACAK…' : teams ? 'ACAK ULANG' : 'ACAK TIM SEKARANG'}</Button>
          {!canShuffle && <span className="font-mono text-label-sm text-error uppercase">MINIMAL {count * 2} PESERTA</span>}
        </div>
      ) : (
        !teams && <p className="font-mono text-label-sm text-on-surface-variant uppercase border-2 border-dashed border-outline p-gutter-sm">Host belum mengacak tim.</p>
      )}

      {teams && (
        <div className={`grid grid-cols-1 ${teams.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'} gap-gutter-md`}>
          {teams.map((t) => (
            <div key={t.id} className="bg-surface border-2 border-outline flex flex-col">
              <header className="flex items-center justify-between px-gutter-md py-gutter-sm border-b-2 border-outline">
                <span className="font-headline text-headline-sm uppercase text-primary">{t.name}</span>
                <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">SKILL {t.totalSkill} • ⌀ {(t.totalSkill / Math.max(1, t.players.length)).toFixed(1)}</span>
              </header>
              <ul>
                {t.players.map((p, i) => (
                  <li key={p.id} className={`flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-xs ${i > 0 ? 'border-t border-outline' : ''}`}>
                    <span className="font-body text-body-md text-on-surface">{p.name}</span>
                    <span className={`font-mono text-label-sm ${p.position === 'KIPER' ? 'text-primary' : 'text-on-surface-variant'}`}>{p.position}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}