import Card from '../ui/Card'
import Badge from '../ui/Badge'
import { formatHour, formatRupiah } from '../../utils/format'

const legend = [
  ['TERSEDIA', 'border-primary text-primary'],
  ['TERISI', 'border-outline text-on-surface-variant bg-surface-container-high'],
  ['MEMBER RUTIN', 'border-dashed border-on-surface-variant text-on-surface-variant'],
  ['KUNCI KAMU', 'border-error bg-error text-on-error'],
  ['TIKETMU', 'border-off-white bg-off-white text-on-primary'],
]

function SlotButton({ slot, status, onPick }) {
  const time = `${formatHour(slot.start)} - ${formatHour(slot.end)}`
  const base = 'border-2 px-gutter-sm py-gutter-sm flex flex-col items-center gap-gutter-xs font-mono tabular-nums transition-colors duration-state-change'
  const map = {
    available: ['border-primary bg-surface text-on-surface hover:bg-primary hover:text-on-primary', formatRupiah(slot.price).replace('RP ', ''), false],
    booked: ['border-outline bg-surface-container-high text-on-surface-variant cursor-not-allowed', 'TERISI', true],
    recurring: ['border-dashed border-on-surface-variant bg-surface text-on-surface-variant cursor-not-allowed', 'MEMBER', true],
    past: ['border-outline bg-surface text-on-surface-variant opacity-40 cursor-not-allowed', 'LEWAT', true],
    locked: ['border-error bg-error text-on-error', 'DIKUNCI', true],
    mine: ['border-off-white bg-off-white text-on-primary', 'TIKETMU', true],
  }
  const [cls, label, disabled] = map[status] || map.booked
  return (
    <button type="button" disabled={disabled} onClick={() => onPick(slot)} aria-label={`${time} ${label}`} className={`${base} ${cls}`}>
      <span className="text-label-sm">{time}</span>
      <span className="text-label-md font-bold">{label}</span>
    </button>
  )
}

export default function CourtSlotMatrix({ rows, resolveStatus, onPick }) {
  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap gap-gutter-xs" aria-label="Keterangan warna slot">
        {legend.map(([l, cls]) => (
          <span key={l} className={`border-2 px-gutter-sm py-gutter-xs font-mono text-label-sm uppercase ${cls}`}>{l}</span>
        ))}
      </div>
      {rows.length === 0 && (
        <p className="font-body text-body-md text-on-surface-variant border-2 border-dashed border-outline p-gutter-md">
          Tidak ada lapangan dengan jenis lantai ini di GOR terpilih.
        </p>
      )}
      {rows.map(({ court, slots }) => (
        <Card key={court.id} variant="inset" className="flex flex-col gap-gutter-md">
          <header className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b-2 border-outline">
            <span className="font-headline text-headline-sm uppercase text-on-surface">{court.name}</span>
            <Badge variant="muted">{court.floor.toUpperCase()}</Badge>
          </header>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-gutter-sm">
            {slots.map((s) => (
              <SlotButton key={s.id} slot={s} status={resolveStatus(s, court)} onPick={(slot) => onPick(slot, court)} />
            ))}
          </div>
        </Card>
      ))}
    </div>
  )
}