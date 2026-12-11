import { useEffect, useRef, useState } from 'react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import Icon from '../ui/Icon'
import { confirmBooking } from '../../services/bookingService'
import { LOCK_DURATION_MS } from '../../store/useBookingStore'
import { RATE_LABEL } from '../../data/mockVenues'
import { formatClock, formatDateShort, formatHour, formatRupiah } from '../../utils/format'

export default function SlotLockCheckoutCard({ locked, expiresAt, user, onExpire, onCancel, onPaid }) {
  const { slot, venue, court } = locked
  const [left, setLeft] = useState(() => Math.max(0, expiresAt - Date.now()))
  const [paying, setPaying] = useState(false)
  const expiredRef = useRef(false)

  useEffect(() => {
    expiredRef.current = false
    const tick = () => {
      const ms = Math.max(0, expiresAt - Date.now())
      setLeft(ms)
      if (ms <= 0 && !expiredRef.current) {
        expiredRef.current = true
        onExpire()
      }
    }
    tick()
    const t = setInterval(tick, 500)
    return () => clearInterval(t)
  }, [expiresAt, onExpire])

  const dp = Math.round(slot.price / 2)
  const pct = Math.min(100, (left / LOCK_DURATION_MS) * 100)
  const urgent = left < 60000

  const pay = async () => {
    setPaying(true)
    const ticket = await confirmBooking({ slot, venue, court, user })
    setPaying(false)
    onPaid(ticket)
  }

  return (
    <Card variant="red" padding="lg" className="flex flex-col gap-gutter-md" aria-live="polite">
      <header className="flex items-center justify-between gap-gutter-sm">
        <span className="font-mono text-label-md text-error uppercase">SLOT DIKUNCI UNTUKMU</span>
        <Badge variant="error">{RATE_LABEL[slot.rateKey]}</Badge>
      </header>

      <div className="flex flex-col items-center gap-gutter-sm bg-surface border-2 border-error py-gutter-md">
        <span className="font-mono text-label-sm text-on-surface-variant uppercase">BAYAR DP SEBELUM</span>
        <span className={`font-mono text-display-lg-mobile tabular-nums ${urgent ? 'text-error' : 'text-on-surface'}`}>{formatClock(left / 1000)}</span>
        <div className="w-4/5 h-2 bg-surface-container-high border border-outline" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full bg-error" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <span className="font-headline text-headline-sm uppercase text-on-surface">{venue.name} • {court.name}</span>
        <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
          {formatDateShort(slot.dateISO)} • {formatHour(slot.start)} - {formatHour(slot.end)} • {court.floor.toUpperCase()}
        </span>
      </div>

      <dl className="border-2 border-outline bg-surface">
        {[['Sewa Lapangan', formatRupiah(slot.price), ''], ['DP Dibayar Sekarang (50%)', formatRupiah(dp), 'text-primary'], ['Sisa di Kasir GOR', formatRupiah(slot.price - dp), '']].map(([k, v, c], i) => (
          <div key={k} className={`flex items-center justify-between gap-gutter-md px-gutter-md py-gutter-sm ${i > 0 ? 'border-t-2 border-outline' : ''}`}>
            <dt className="font-body text-body-md text-on-surface-variant">{k}</dt>
            <dd className={`font-mono text-mono-sm tabular-nums ${c || 'text-on-surface'}`}>{v}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col gap-gutter-sm">
        <Button size="lg" full onClick={pay} disabled={paying || left <= 0}>
          {paying ? 'MEMPROSES…' : `BAYAR DP ${formatRupiah(dp)} (SIMULASI)`}
        </Button>
        <Button variant="secondary" full onClick={onCancel} disabled={paying}>BATALKAN & LEPAS SLOT</Button>
      </div>
      <p className="flex items-start gap-gutter-xs font-body text-label-sm text-on-surface-variant">
        <Icon name="info" className="text-body-md shrink-0" /> Lewat batas waktu, kunci dilepas otomatis dan slot kembali terbuka untuk pemain lain.
      </p>
    </Card>
  )
}