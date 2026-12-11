import { formatHour, formatRupiah } from '../../utils/format'

// cellFor(court, hour) -> { kind: 'free'|'online'|'walkin'|'member', booking?, price, past }
export default function MultiCourtScheduleGrid({ courts, hours, cellFor, onCell }) {
  return (
    <div className="overflow-x-auto border-2 border-outline bg-surface-container" role="region" aria-label="Jadwal semua lapangan" tabIndex={0}>
      <table className="w-full min-w-[560px] border-collapse">
        <thead>
          <tr>
            <th className="sticky left-0 z-10 bg-surface-container-high border-b-2 border-r-2 border-outline px-gutter-sm py-gutter-sm font-mono text-label-sm text-on-surface-variant uppercase text-left w-20">JAM</th>
            {courts.map((c) => (
              <th key={c.id} className="border-b-2 border-outline bg-surface-container-high px-gutter-sm py-gutter-sm text-left">
                <span className="block font-headline text-headline-sm uppercase text-on-surface">{c.name}</span>
                <span className="font-mono text-label-sm text-on-surface-variant uppercase">{c.floor}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {hours.map((h) => (
            <tr key={h}>
              <th scope="row" className="sticky left-0 z-10 bg-surface-container-high border-r-2 border-t border-outline px-gutter-sm py-gutter-xs font-mono text-label-md tabular-nums text-on-surface-variant text-left">{formatHour(h)}</th>
              {courts.map((c) => {
                const cell = cellFor(c, h)
                const b = cell.booking
                let cls = 'border-dashed border-primary/60 text-on-surface-variant hover:bg-primary hover:text-on-primary hover:border-solid'
                let label = formatRupiah(cell.price).replace('RP ', '')
                let sub = 'KOSONG'
                if (cell.past && cell.kind === 'free') { cls = 'border-outline text-on-surface-variant opacity-40 cursor-not-allowed'; sub = 'LEWAT' }
                if (cell.kind === 'online' || cell.kind === 'walkin') {
                  label = b.name
                  sub = b.checkedIn ? (cell.kind === 'walkin' ? 'WALK-IN ✓' : '✓ CHECK-IN') : cell.kind === 'walkin' ? 'WALK-IN' : `SISA ${formatRupiah(b.price - b.dp).replace('RP ', '')}`
                  cls = b.checkedIn ? 'border-off-white bg-off-white text-on-primary' : 'border-primary bg-surface text-on-surface hover:bg-surface-container-high'
                }
                if (cell.kind === 'member') { label = 'MEMBER'; sub = 'RUTIN'; cls = 'border-dashed border-on-surface-variant bg-surface-container-high text-on-surface-variant cursor-default' }
                const disabled = (cell.past && cell.kind === 'free') || cell.kind === 'member' || (b && b.checkedIn)
                return (
                  <td key={c.id} className="border-t border-outline p-[3px]">
                    <button type="button" disabled={disabled} onClick={() => onCell(c, h, cell)}
                      aria-label={`${c.name} ${formatHour(h)} ${sub}`}
                      className={`w-full border-2 px-gutter-xs py-gutter-xs flex flex-col items-start font-mono tabular-nums transition-colors duration-state-change ${cls}`}>
                      <span className="text-label-sm font-bold truncate max-w-full">{label}</span>
                      <span className="text-[10px] uppercase">{sub}</span>
                    </button>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}