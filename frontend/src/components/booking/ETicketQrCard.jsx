import { QRCodeSVG } from 'qrcode.react'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { formatDateShort, formatHour, formatRupiah } from '../../utils/format'

export default function ETicketQrCard({ ticket, highlight = false }) {
  const q = new URLSearchParams({
    venue: ticket.venueName, court: ticket.courtName, floor: ticket.floor,
    date: ticket.dateISO, start: String(ticket.start), end: String(ticket.end), total: String(ticket.total),
  }).toString()

  return (
    <Card variant={highlight ? 'lime' : 'elevated'} padding="none" className="overflow-hidden">
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto]">
        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="font-mono text-label-sm text-on-surface-variant uppercase">E-TIKET • {ticket.code}</span>
            <Badge variant="lime">DP LUNAS</Badge>
          </header>
          <div className="flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-headline-md uppercase text-on-surface">{ticket.venueName}</h3>
            <span className="font-mono text-mono-sm text-on-surface-variant uppercase">{ticket.courtName} • {ticket.floor}</span>
          </div>
          <div className="grid grid-cols-2 gap-gutter-sm">
            <div className="bg-surface border-2 border-outline p-gutter-sm flex flex-col">
              <span className="font-mono text-label-sm text-on-surface-variant uppercase">JADWAL</span>
              <span className="font-mono text-mono-sm text-on-surface tabular-nums">{formatDateShort(ticket.dateISO)}</span>
              <span className="font-mono text-mono-sm text-primary tabular-nums">{formatHour(ticket.start)} - {formatHour(ticket.end)}</span>
            </div>
            <div className="bg-surface border-2 border-outline p-gutter-sm flex flex-col">
              <span className="font-mono text-label-sm text-on-surface-variant uppercase">SISA DI KASIR</span>
              <span className="font-mono text-mono-md text-on-surface tabular-nums">{formatRupiah(ticket.remaining)}</span>
              <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">DP {formatRupiah(ticket.dp)}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-gutter-sm pt-gutter-sm border-t-2 border-outline">
            <Button to={`/app/arena-mabar?new=1&${q}`} size="sm">BUAT OPEN MABAR →</Button>
            <Button to={`/app/sparring?post=1&${q}`} variant="secondary" size="sm">CARI LAWAN SPARRING →</Button>
          </div>
        </div>
        <div className="border-t-2 sm:border-t-0 sm:border-l-2 border-dashed border-outline p-gutter-lg flex flex-col items-center justify-center gap-gutter-sm bg-surface">
          <div className="bg-off-white p-gutter-sm border-2 border-obsidian">
            <QRCodeSVG value={ticket.qrValue} size={132} level="M" bgColor="#FAFAFA" fgColor="#09090B" />
          </div>
          <span className="font-mono text-label-sm text-on-surface-variant uppercase text-center">TUNJUKKAN KE KASIR</span>
          <span className="font-mono text-label-sm text-on-surface uppercase">{ticket.playerName}</span>
        </div>
      </div>
    </Card>
  )
}