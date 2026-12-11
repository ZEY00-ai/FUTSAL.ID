import Card from '../ui/Card'
import Icon from '../ui/Icon'
import { FOUL_ALERT_AT } from '../../store/useScoreboardStore'

function Side({ team, align }) {
  const alert = team.fouls >= FOUL_ALERT_AT
  return (
    <div className={`flex flex-col gap-gutter-sm p-gutter-sm sm:p-gutter-md min-w-0 ${alert ? 'bg-error/15' : ''} ${align === 'right' ? 'items-end text-right' : 'items-start'}`}>
      <span className="font-headline text-headline-sm uppercase text-on-surface truncate max-w-full">{team.name}</span>
      <span className="font-mono text-[clamp(3.5rem,14vw,6rem)] leading-none tabular-nums text-primary" aria-label={`Skor ${team.name}`}>{team.score}</span>
      <div className="flex flex-col gap-gutter-xs">
        <span className={`font-mono text-label-sm uppercase ${alert ? 'text-error' : 'text-on-surface-variant'}`}>FOUL TIM {team.fouls}</span>
        <div className={`flex gap-[3px] ${align === 'right' ? 'justify-end' : ''}`}>
          {Array.from({ length: FOUL_ALERT_AT }, (_, i) => (
            <span key={i} className={`h-3 w-3 sm:w-5 border border-obsidian ${i < team.fouls ? 'bg-error' : 'bg-surface-container-high'}`} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function ScoreFoulBoard({ match }) {
  const alerts = [match.home, match.away].filter((t) => t.fouls >= FOUL_ALERT_AT)
  return (
    <div className="flex flex-col gap-gutter-sm">
      <Card variant="elevated" padding="none">
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch">
          <Side team={match.home} align="left" />
          <span className="self-center font-mono text-headline-md text-on-surface-variant px-gutter-xs">VS</span>
          <Side team={match.away} align="right" />
        </div>
      </Card>
      {alerts.map((t) => (
        <div key={t.name} role="alert" className="flex items-center gap-gutter-sm border-2 border-obsidian bg-error text-on-error px-gutter-md py-gutter-sm font-mono text-label-md uppercase animate-pulse">
          <Icon name="warning" /> {t.fouls >= FOUL_ALERT_AT + 1 ? `${t.name}: FOUL KE-${t.fouls}! PINALTI / TENDANGAN BEBAS 10 M` : `${t.name}: FOUL KE-${FOUL_ALERT_AT}! FOUL BERIKUTNYA = PINALTI`}
        </div>
      ))}
    </div>
  )
}