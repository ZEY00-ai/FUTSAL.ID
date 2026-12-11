import Card from '../ui/Card'
import Button from '../ui/Button'
import { formatClock } from '../../utils/format'

const META = { GOAL: ['⚽ GOL', 'text-primary'], SAVE: ['🧤 SAVE', 'text-on-surface'], FOUL: ['🟨 FOUL', 'text-error'] }

export default function MatchEventLog({ match, onUndo }) {
  const find = (e) => match[e.side].players.find((p) => p.id === e.playerId)
  return (
    <Card variant="plain" padding="none">
      <header className="flex items-center justify-between gap-gutter-sm p-gutter-md border-b-2 border-outline">
        <h2 className="font-headline text-headline-sm uppercase text-on-surface">KRONOLOGI ({match.events.length})</h2>
        <Button size="sm" variant="secondary" disabled={match.events.length === 0 || match.finalized} onClick={onUndo}>↶ UNDO TERAKHIR</Button>
      </header>
      {match.events.length === 0 ? (
        <p className="p-gutter-md font-body text-body-md text-on-surface-variant">Belum ada kejadian. Tekan START lalu catat gol, save, dan foul.</p>
      ) : (
        <ul className="max-h-72 overflow-y-auto">
          {match.events.map((e) => {
            const [label, tone] = META[e.type]
            const assist = e.assistId ? match[e.side].players.find((p) => p.id === e.assistId) : null
            return (
              <li key={e.id} className="flex items-center gap-gutter-sm px-gutter-md py-gutter-xs border-t border-outline first:border-t-0">
                <span className="font-mono text-label-sm text-on-surface-variant tabular-nums w-14">B{e.period} {formatClock(e.clock)}</span>
                <span className={`font-mono text-label-md w-20 ${tone}`}>{label}</span>
                <span className="font-body text-body-md text-on-surface flex-1">{find(e)?.name}{assist && <span className="text-on-surface-variant"> (assist {assist.name})</span>}</span>
                <span className="font-mono text-label-sm text-on-surface-variant uppercase truncate max-w-[90px]">{match[e.side].name.split(' ')[0]}</span>
              </li>
            )
          })}
        </ul>
      )}
    </Card>
  )
}