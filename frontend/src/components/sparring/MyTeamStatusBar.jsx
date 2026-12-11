import Card from '../ui/Card'
import Button from '../ui/Button'
import Badge from '../ui/Badge'

export default function MyTeamStatusBar({ team, onPost }) {
  const { menang, seri, kalah } = team.record
  return (
    <Card variant="lime" padding="lg" className="pitch-grid-bg flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
      <div className="flex flex-col gap-gutter-xs">
        <span className="font-mono text-label-sm text-on-surface-variant uppercase">TIM SAYA • KAPTEN {team.captain.toUpperCase()}</span>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <h2 className="font-display text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface">{team.name}</h2>
          <Badge variant="lime">{team.level}</Badge>
        </div>
        <span className="font-mono text-label-sm text-on-surface-variant uppercase">{team.city} • {team.members} PEMAIN</span>
      </div>
      <div className="flex items-center gap-gutter-sm">
        {[['M', menang, 'text-primary'], ['S', seri, 'text-on-surface'], ['K', kalah, 'text-error']].map(([l, v, c]) => (
          <div key={l} className="bg-surface border-2 border-outline w-16 py-gutter-sm flex flex-col items-center">
            <span className={`font-mono text-mono-md tabular-nums ${c}`}>{v}</span>
            <span className="font-mono text-label-sm text-on-surface-variant">{l}</span>
          </div>
        ))}
        <Button onClick={onPost} size="lg" className="ml-gutter-sm">+ POSTING JADWAL</Button>
      </div>
    </Card>
  )
}