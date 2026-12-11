import Button from '../ui/Button'

const stat = (label, v) => (
  <span className="flex flex-col items-center w-9">
    <span className="font-mono text-mono-sm tabular-nums text-on-surface">{v}</span>
    <span className="font-mono text-[10px] text-on-surface-variant">{label}</span>
  </span>
)

export default function PlayerQuickStatRow({ player, disabled, onGoal, onSave, onFoul }) {
  const keeper = player.position === 'KIPER'
  return (
    <li className="flex flex-wrap items-center gap-gutter-sm px-gutter-md py-gutter-sm border-t border-outline first:border-t-0">
      <div className="flex-1 min-w-[120px] flex flex-col">
        <span className="font-body text-body-md text-on-surface">{player.name}</span>
        <span className={`font-mono text-label-sm ${keeper ? 'text-primary' : 'text-on-surface-variant'}`}>{player.position}</span>
      </div>
      <div className="flex">{stat('G', player.goals)}{stat('A', player.assists)}{stat('S', player.saves)}{stat('F', player.fouls)}</div>
      <div className="flex gap-gutter-xs">
        <Button size="sm" disabled={disabled} onClick={onGoal} aria-label={`Gol ${player.name}`}>+1 GOL</Button>
        {keeper && <Button size="sm" variant="secondary" disabled={disabled} onClick={onSave} aria-label={`Save ${player.name}`}>+1 SAVE</Button>}
        <Button size="sm" variant="outlineDanger" disabled={disabled} onClick={onFoul} aria-label={`Foul ${player.name}`}>FOUL</Button>
      </div>
    </li>
  )
}