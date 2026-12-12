import Card from '../ui/Card'

export default function AuditLogList({ log }) {
  return (
    <Card variant="plain" padding="none">
      <h2 className="font-headline text-headline-sm uppercase text-on-surface p-gutter-md border-b-2 border-outline">LOG AKTIVITAS ADMIN ({log.length})</h2>
      <ul className="max-h-[32rem] overflow-y-auto">
        {log.map((a) => (
          <li key={a.id} className="flex flex-wrap items-baseline gap-gutter-sm px-gutter-md py-gutter-sm border-t border-outline first:border-t-0">
            <span className="font-mono text-label-sm text-on-surface-variant tabular-nums w-36">{new Date(a.at).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}</span>
            <span className="font-mono text-label-sm text-primary uppercase">{a.actor}</span>
            <span className="font-body text-body-md text-on-surface flex-1 min-w-[200px]">{a.action}</span>
          </li>
        ))}
      </ul>
    </Card>
  )
}