import { useState } from 'react'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import { formatDateShort, formatRupiah } from '../../utils/format'

export default function MabarSessionHeader({ session }) {
  const [copied, setCopied] = useState(false)
  const confirmed = session.participants.filter((p) => p.status === 'confirmed').length
  const waiting = session.participants.filter((p) => p.status === 'waiting').length
  const full = confirmed >= session.quota
  const link = `${window.location.origin}/m/${session.shortCode}`
  const waText = encodeURIComponent(`${session.title} — ${formatDateShort(session.dateISO)} ${session.startTime}. Daftar tanpa login: ${link}`)

  const copy = async () => {
    try { await navigator.clipboard.writeText(link) } catch {
      const el = document.createElement('textarea'); el.value = link
      document.body.appendChild(el); el.select(); document.execCommand('copy'); document.body.removeChild(el)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card variant="lime" padding="lg" className="flex flex-col gap-gutter-md">
      <header className="flex flex-wrap items-start justify-between gap-gutter-sm">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-sm text-primary uppercase">[ OPEN MABAR • HOST {session.hostName.toUpperCase()} ]</span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface">{session.title}</h1>
        </div>
        <Badge variant={full ? 'error' : 'lime'}>{full ? 'KUOTA PENUH' : `SISA ${session.quota - confirmed} SLOT`}</Badge>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
        <div className="bg-surface border-2 border-outline p-gutter-sm flex flex-col">
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">LAPANGAN</span>
          <span className="font-body text-body-md text-on-surface">{session.venueName}</span>
          <span className="font-mono text-label-sm text-on-surface-variant">{session.courtName}</span>
        </div>
        <div className="bg-surface border-2 border-outline p-gutter-sm flex flex-col">
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">JADWAL</span>
          <span className="font-mono text-mono-sm text-on-surface tabular-nums">{formatDateShort(session.dateISO)}</span>
          <span className="font-mono text-mono-sm text-primary tabular-nums">{session.startTime} - {session.endTime}</span>
        </div>
        <div className="bg-surface border-2 border-outline p-gutter-sm flex flex-col">
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">PATUNGAN / ORANG</span>
          <span className="font-mono text-mono-md text-primary tabular-nums">{formatRupiah(session.pricePerPerson)}</span>
          <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">TOTAL {formatRupiah(session.totalCost)}</span>
        </div>
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <div className="flex items-center justify-between font-mono text-label-sm uppercase tabular-nums">
          <span className="text-on-surface">KUOTA {confirmed}/{session.quota}</span>
          <span className="text-on-surface-variant">{waiting} ANTREAN</span>
        </div>
        <div className="flex gap-[3px]" role="progressbar" aria-valuenow={confirmed} aria-valuemin={0} aria-valuemax={session.quota} aria-label="Kuota terisi">
          {Array.from({ length: session.quota }, (_, i) => (
            <span key={i} className={`h-3 flex-1 border border-obsidian ${i < confirmed ? 'bg-primary' : 'bg-surface-container-high'}`} />
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-gutter-sm pt-gutter-sm border-t-2 border-outline">
        <div className="flex-1 min-w-0 flex items-center gap-gutter-sm bg-surface border-2 border-outline px-gutter-md py-gutter-sm">
          <Icon name="link" className="text-primary shrink-0" />
          <span className="font-mono text-mono-sm text-on-surface truncate">{link.replace(/^https?:\/\//, '')}</span>
        </div>
        <Button size="md" onClick={copy}>{copied ? 'TERSALIN ✓' : 'SALIN LINK'}</Button>
        <Button variant="secondary" href={`https://wa.me/?text=${waText}`} target="_blank" rel="noreferrer">BAGIKAN WA</Button>
      </div>
    </Card>
  )
}