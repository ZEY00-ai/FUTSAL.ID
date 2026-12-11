import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { formatClock } from '../../utils/format'

export default function MatchClockHeader({ match, onToggle, onNextPeriod, onFinish }) {
  const ended = match.clock === 0
  const lastPeriodDone = ended && match.period === 2
  return (
    <Card variant="lime" padding="lg" className="flex flex-col items-center gap-gutter-md text-center">
      <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
        <Badge variant="lime">BABAK {match.period}/2</Badge>
        <Badge variant={match.running ? 'error' : 'muted'}>{match.finalized ? 'SELESAI' : match.running ? '● LIVE' : 'JEDA'}</Badge>
      </div>
      <span className="font-mono text-label-md text-on-surface-variant uppercase">{match.venueName}</span>
      <span
        role="timer" aria-label="Waktu pertandingan"
        className={`font-mono text-[clamp(4rem,18vw,8rem)] leading-none tabular-nums ${ended ? 'text-error' : 'text-on-surface'}`}
      >
        {formatClock(match.clock)}
      </span>
      <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
        {!match.finalized && !ended && (
          <Button size="lg" variant={match.running ? 'secondary' : 'primary'} onClick={onToggle}>
            {match.running ? 'PAUSE' : 'START'}
          </Button>
        )}
        {!match.finalized && ended && match.period === 1 && <Button size="lg" onClick={onNextPeriod}>MULAI BABAK 2 →</Button>}
        {!match.finalized && (
          <Button size="lg" variant={lastPeriodDone ? 'primary' : 'dark'} onClick={onFinish}>AKHIRI & VALIDASI</Button>
        )}
      </div>
    </Card>
  )
}