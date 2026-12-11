import { useCallback, useEffect, useMemo, useState } from 'react'
import VenueFilterBar from '../../components/booking/VenueFilterBar'
import CourtSlotMatrix from '../../components/booking/CourtSlotMatrix'
import SlotLockCheckoutCard from '../../components/booking/SlotLockCheckoutCard'
import ETicketQrCard from '../../components/booking/ETicketQrCard'
import Card from '../../components/ui/Card'
import Icon from '../../components/ui/Icon'
import { getVenues, getSlots, lockSlot as lockSlotApi } from '../../services/bookingService'
import { useBookingStore } from '../../store/useBookingStore'
import { useAuthStore } from '../../store/useAuthStore'
import { getDateOptions } from '../../data/mockVenues'
import { toISODate } from '../../utils/format'

export default function BookingPage() {
  const user = useAuthStore((s) => s.user)
  const { filters, setFilters, lockedSlot, lockExpiresAt, lockSlot, releaseLock, addTicket, tickets } = useBookingStore()

  const dateOptions = useMemo(() => getDateOptions(7), [])
  const date = dateOptions.includes(filters.date) ? filters.date : dateOptions[0]

  const [venues, setVenues] = useState([])
  const [venueId, setVenueId] = useState(null)
  const [slotData, setSlotData] = useState({ key: null, rows: [] })
  const [notice, setNotice] = useState(null)
  const [newTicketCode, setNewTicketCode] = useState(null)

  useEffect(() => {
    let off = false
    getVenues({ city: filters.city, floor: filters.floor }).then((list) => {
      if (off) return
      setVenues(list)
      setVenueId((prev) => (list.some((v) => v.id === prev) ? prev : list[0]?.id ?? null))
    })
    return () => { off = true }
  }, [filters.city, filters.floor])

  const slotKey = `${venueId}|${date}`
  useEffect(() => {
    if (!venueId) return undefined
    let off = false
    getSlots(venueId, date).then((rows) => { if (!off) setSlotData({ key: slotKey, rows }) })
    return () => { off = true }
  }, [venueId, date, slotKey])

  const loading = !!venueId && slotData.key !== slotKey
  const venue = venues.find((v) => v.id === venueId)
  const rows = slotData.key === slotKey ? slotData.rows.filter((r) => !filters.floor || r.court.floor === filters.floor) : []

  const mineKeys = useMemo(
    () => new Set(tickets.map((t) => `${t.venueId}|${t.courtName}|${t.dateISO}|${t.start}`)),
    [tickets],
  )

  const resolveStatus = (slot, court) => {
    if (lockedSlot?.slot.id === slot.id) return 'locked'
    if (venue && mineKeys.has(`${venue.id}|${court.name}|${slot.dateISO}|${slot.start}`)) return 'mine'
    if (slot.dateISO === toISODate() && slot.hour <= new Date().getHours()) return 'past'
    return slot.status
  }

  const onPick = async (slot, court) => {
    if (!venue) return
    await lockSlotApi(slot)
    lockSlot({ slot, venue, court })
    setNotice(null)
  }

  const onExpire = useCallback(() => {
    releaseLock()
    setNotice({ tone: 'error', text: 'WAKTU HABIS. KUNCI SLOT DILEPAS — PILIH SLOT LAGI.' })
  }, [releaseLock])

  const onCancel = () => { releaseLock(); setNotice({ tone: 'info', text: 'SLOT DILEPAS.' }) }

  const onPaid = (ticket) => {
    addTicket(ticket)
    setNewTicketCode(ticket.code)
    setNotice({ tone: 'ok', text: `DP LUNAS. E-TIKET ${ticket.code} TERBIT — LIHAT DI BAWAH.` })
  }

  return (
    <div className="flex flex-col gap-gutter-xl">
      <header className="flex flex-col gap-gutter-xs">
        <span className="font-mono text-label-md text-primary uppercase">[ BOOKING GOR ]</span>
        <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface">CEK SLOT & KUNCI LAPANGAN</h1>
      </header>

      {notice && (
        <div role="status" className={`flex items-center gap-gutter-sm border-2 px-gutter-md py-gutter-sm font-mono text-label-md uppercase ${notice.tone === 'error' ? 'border-error bg-error text-on-error' : notice.tone === 'ok' ? 'border-obsidian bg-primary text-on-primary' : 'border-outline bg-surface-container text-on-surface'}`}>
          <Icon name={notice.tone === 'error' ? 'timer_off' : 'info'} /> {notice.text}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-gutter-xl items-start">
        <div className="flex flex-col gap-gutter-lg min-w-0">
          <VenueFilterBar filters={{ ...filters, date }} date={date} dateOptions={dateOptions} onChange={setFilters} venues={venues} venueId={venueId} onVenue={setVenueId} />
          {loading ? (
            <p className="font-mono text-label-md text-on-surface-variant uppercase border-2 border-dashed border-outline p-gutter-lg">MEMUAT SLOT…</p>
          ) : (
            venue && <CourtSlotMatrix rows={rows} resolveStatus={resolveStatus} onPick={onPick} />
          )}
        </div>

        <aside className="xl:sticky xl:top-24 flex flex-col gap-gutter-md">
          {lockedSlot ? (
            <SlotLockCheckoutCard locked={lockedSlot} expiresAt={lockExpiresAt} user={user} onExpire={onExpire} onCancel={onCancel} onPaid={onPaid} />
          ) : (
            <Card variant="inset" padding="lg" className="flex flex-col gap-gutter-sm border-dashed">
              <Icon name="lock_clock" className="text-primary text-headline-md" />
              <h2 className="font-headline text-headline-sm uppercase text-on-surface">PILIH SLOT TERSEDIA</h2>
              <p className="font-body text-body-md text-on-surface-variant">Klik slot berborder lime. Slot langsung dikunci 10 menit untukmu sampai DP dibayar — pemain lain tidak bisa mengambilnya.</p>
            </Card>
          )}
        </aside>
      </div>

      <section className="flex flex-col gap-gutter-md" aria-label="E-Tiket saya">
        <h2 className="font-headline text-headline-md uppercase text-on-surface">E-TIKET SAYA ({tickets.length})</h2>
        {tickets.length === 0 ? (
          <p className="font-body text-body-md text-on-surface-variant border-2 border-dashed border-outline p-gutter-lg">Belum ada tiket. Kunci slot dan bayar DP untuk menerbitkan E-Tiket QR.</p>
        ) : (
          <div className="grid grid-cols-1 2xl:grid-cols-2 gap-gutter-lg">
            {tickets.map((t) => <ETicketQrCard key={t.code} ticket={t} highlight={t.code === newTicketCode} />)}
          </div>
        )}
      </section>
    </div>
  )
}