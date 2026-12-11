import Card from '../ui/Card'

export default function LeaderboardTable({ rows, meId, loading, unit }) {
  return (
    <Card variant="elevated" padding="none">
      <div className="grid grid-cols-[48px_1fr_auto] gap-gutter-sm px-gutter-md py-gutter-sm border-b-2 border-outline font-mono text-label-sm text-on-surface-variant uppercase">
        <span>#</span><span>PEMAIN</span><span>{unit || 'NILAI'}</span>
      </div>
      {loading ? (
        <p className="p-gutter-lg font-mono text-label-md text-on-surface-variant uppercase">MEMUAT KLASEMEN…</p>
      ) : rows.length === 0 ? (
        <p className="p-gutter-lg font-body text-body-md text-on-surface-variant">Belum ada data untuk filter ini.</p>
      ) : (
        <ol>
          {rows.map((r) => (
            <li key={r.id} className={`grid grid-cols-[48px_1fr_auto] items-center gap-gutter-sm px-gutter-md py-gutter-sm border-t border-outline first:border-t-0 ${r.id === meId ? 'bg-surface border-l-4 border-l-primary' : ''}`}>
              <span className={`font-mono text-mono-md tabular-nums ${r.rank === 1 ? 'text-primary' : 'text-on-surface-variant'}`}>{String(r.rank).padStart(2, '0')}</span>
              <span className="flex flex-col min-w-0">
                <span className="font-body text-body-md text-on-surface truncate">{r.name}{r.id === meId && <span className="font-mono text-label-sm text-primary"> (KAMU)</span>}</span>
                <span className="font-mono text-label-sm text-on-surface-variant truncate">{r.position} • {r.gor} • {r.matches} MAIN</span>
              </span>
              <span className={`font-mono text-mono-md tabular-nums ${r.rank === 1 ? 'text-primary' : 'text-on-surface'}`}>{r.value}</span>
            </li>
          ))}
        </ol>
      )}
    </Card>
  )
}