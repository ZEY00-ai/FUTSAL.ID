import { useEffect, useMemo, useState } from 'react'
import { Navigate, useSearchParams } from 'react-router-dom'
import GorKpiStrip from '../../components/gor/GorKpiStrip'
import MultiCourtScheduleGrid from '../../components/gor/MultiCourtScheduleGrid'
import QrCheckInModal from '../../components/gor/QrCheckInModal'
import WalkInBookingModal from '../../components/gor/WalkInBookingModal'
import RecurringMemberTable from '../../components/gor/RecurringMemberTable'
import DynamicPricingRules from '../../components/gor/DynamicPricingRules'
import FinancialSummaryPanel from '../../components/gor/FinancialSummaryPanel'
import Button from '../../components/ui/Button'
import Icon from '../../components/ui/Icon'
import { getGorDay, getMembers, getTransactions, saveRates, getGorVenue, GOR_HOURS } from '../../services/gorService'
import { getDateOptions, getRate } from '../../data/mockVenues'
import { useAuthStore, ROLES } from '../../store/useAuthStore'
import { formatDateShort, formatRupiah, toISODate } from '../../utils/format'

const OWNER_TABS = ['tarif', 'laporan']
const TITLES = { kalender: 'KALENDER & KASIR', member: 'MEMBER RUTIN', tarif: 'TARIF & LAPANGAN', laporan: 'LAPORAN KEUANGAN' }
const venue = getGorVenue()
const initialRates = () => Object.fromEntries(venue.courts.map((c) => [c.id, { ...c.rates }]))

export default function GorDashboardPage() {
  const user = useAuthStore((s) => s.user)
  const isOwner = user.role === ROLES.OWNER
  const [params] = useSearchParams()
  const tab = params.get('tab') || 'kalender'

  const dateOptions = useMemo(() => getDateOptions(7), [])
  const [date, setDate] = useState(dateOptions[0])
  const [base, setBase] = useState({ key: null, bookings: [] })
  const [members, setMembers] = useState([])
  const [txs, setTxs] = useState([])
  const [rates, setRates] = useState(initialRates)
  const [savedRates, setSavedRates] = useState(initialRates)
  const [saving, setSaving] = useState(false)
  const [walkins, setWalkins] = useState([])
  const [overrides, setOverrides] = useState({})
  const [ledger, setLedger] = useState([])
  const [walkTarget, setWalkTarget] = useState(null)
  const [checkin, setCheckin] = useState(null)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    let off = false
    getGorDay(date).then((d) => { if (!off) setBase({ key: date, bookings: d.bookings }) })
    return () => { off = true }
  }, [date])

  useEffect(() => {
    let off = false
    getMembers().then((m) => { if (!off) setMembers(m) })
    getTransactions().then((t) => { if (!off) setTxs(t) })
    return () => { off = true }
  }, [])

  const courts = useMemo(() => venue.courts.map((c) => ({ ...c, rates: rates[c.id] })), [rates])
  const today = toISODate()
  const [nowHour] = useState(() => new Date().getHours())
  const loading = base.key !== date

  const bookings = useMemo(
    () => (loading ? [] : [...base.bookings, ...walkins.filter((w) => w.date === date)].map((b) => ({ ...b, ...(overrides[b.id] || {}) }))),
    [loading, base, walkins, date, overrides],
  )

  if (OWNER_TABS.includes(tab) && !isOwner) return <Navigate to="/gor?tab=kalender" replace />

  const cellFor = (court, hour) => {
    const b = bookings.find((x) => x.courtId === court.id && x.hour === hour)
    const kind = b ? (b.source === 'MEMBER' ? 'member' : b.source === 'WALKIN' ? 'walkin' : 'online') : 'free'
    return { kind, booking: b, price: getRate(court, hour, date), past: date === today && hour < nowHour }
  }

  const lastHour = GOR_HOURS[GOR_HOURS.length - 1]

  const onCell = (court, hour, cell) => {
    if (cell.kind === 'free') {
      let max = 0
      while (max < 3 && hour + max <= lastHour && cellFor(court, hour + max).kind === 'free') max++
      setWalkTarget({ court, hour, unitPrice: cell.price, max: Math.max(1, max) })
    } else if (cell.kind === 'online' && !cell.booking.checkedIn) {
      setCheckin({ code: cell.booking.code, n: Date.now() })
    }
  }

  const doCheckIn = (b) => {
    setOverrides((o) => ({ ...o, [b.id]: { checkedIn: true, settled: true } }))
    setLedger((l) => [...l, { id: 'lg-' + b.id, date: b.date, type: 'KASIR', desc: `Pelunasan ${b.name}`, amount: b.price - b.dp, method: 'TUNAI' }])
    setNotice(`${b.name} CHECK-IN. TERIMA PELUNASAN ${formatRupiah(b.price - b.dp)}.`)
  }

  const doWalkIn = ({ name, duration, method }) => {
    const { court, hour, unitPrice } = walkTarget
    const stamp = Date.now()
    const rows = Array.from({ length: duration }, (_, i) => ({
      id: `wi-${stamp}-${i}`, code: `WLK-${stamp.toString(36).toUpperCase()}${i}`, courtId: court.id, hour: hour + i, date,
      source: 'WALKIN', name, price: unitPrice, dp: unitPrice, settled: true, checkedIn: true,
    }))
    setWalkins((w) => [...w, ...rows])
    setLedger((l) => [...l, { id: `lg-wi-${stamp}`, date, type: 'KASIR', desc: `Walk-in ${name}`, amount: unitPrice * duration, method }])
    setNotice(`WALK-IN ${name.toUpperCase()} • ${court.name} • ${duration} JAM TERCATAT.`)
  }

  // KPI
  const total = courts.length * GOR_HOURS.length
  const playable = bookings.filter((b) => b.source !== 'MEMBER')
  const checked = playable.filter((b) => b.checkedIn).length
  const revenue = playable.reduce((a, b) => a + (b.source === 'WALKIN' ? b.price : b.dp + (b.checkedIn ? b.price - b.dp : 0)), 0)
  const kpis = [
    { label: 'Jam Terisi', value: `${bookings.length}/${total}`, sub: `OKUPANSI ${Math.round((bookings.length / total) * 100)}%`, tone: 'lime' },
    { label: 'Booking Online', value: String(bookings.filter((b) => b.source === 'ONLINE').length), sub: 'DP SUDAH MASUK' },
    { label: 'Check-in', value: `${checked}/${playable.length}`, sub: 'TIKET & WALK-IN' },
    { label: 'Pemasukan Hari Ini', value: isOwner ? formatRupiah(revenue) : '• • •', sub: isOwner ? 'DP + PELUNASAN + WALK-IN' : 'HANYA OWNER' },
  ]

  const changeRate = (id, key, value) => setRates((r) => ({ ...r, [id]: { ...r[id], [key]: value } }))
  const bulk = (pct) => setRates((r) => Object.fromEntries(Object.entries(r).map(([id, v]) => [id, Object.fromEntries(Object.entries(v).map(([k, n]) => [k, Math.round((n * (100 + pct)) / 100 / 5000) * 5000]))])))
  const dirty = JSON.stringify(rates) !== JSON.stringify(savedRates)
  const save = async () => {
    setSaving(true)
    await saveRates(rates)
    setSavedRates(rates)
    setSaving(false)
    setNotice('TARIF BARU TERSIMPAN. BERLAKU UNTUK BOOKING SELANJUTNYA.')
  }

  return (
    <div className="flex flex-col gap-gutter-xl">
      <header className="flex flex-wrap items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-md text-primary uppercase">[ {venue.name} • {isOwner ? 'OWNER' : 'KASIR'} ]</span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface">{TITLES[tab] || TITLES.kalender}</h1>
        </div>
        {tab === 'kalender' && <Button size="lg" onClick={() => setCheckin({ code: '', n: Date.now() })}>SCAN QR CHECK-IN</Button>}
      </header>

      {notice && (
        <div role="status" className="flex items-center gap-gutter-sm border-2 border-obsidian bg-primary text-on-primary px-gutter-md py-gutter-sm font-mono text-label-md uppercase">
          <Icon name="check_circle" /> {notice}
        </div>
      )}

      {tab === 'kalender' && (
        <>
          <GorKpiStrip items={kpis} />
          <div role="group" aria-label="Pilih tanggal" className="flex gap-gutter-xs overflow-x-auto pb-gutter-xs">
            {dateOptions.map((d) => (
              <button key={d} type="button" aria-pressed={date === d} onClick={() => setDate(d)}
                className={`shrink-0 border-2 px-gutter-md py-gutter-sm font-mono text-label-md uppercase tabular-nums ${date === d ? 'bg-primary text-on-primary border-obsidian' : 'bg-surface text-on-surface border-outline hover:border-primary'}`}>{formatDateShort(d)}</button>
            ))}
          </div>
          {loading ? (
            <p className="font-mono text-label-md text-on-surface-variant uppercase border-2 border-dashed border-outline p-gutter-lg">MEMUAT JADWAL…</p>
          ) : (
            <MultiCourtScheduleGrid courts={courts} hours={GOR_HOURS} cellFor={cellFor} onCell={onCell} />
          )}
        </>
      )}

      {tab === 'member' && <RecurringMemberTable members={members} readOnly={!isOwner} onMarkPaid={(id) => setMembers((m) => m.map((x) => (x.id === id ? { ...x, status: 'lunas' } : x)))} />}
      {tab === 'tarif' && <DynamicPricingRules courts={courts} rates={rates} dirty={dirty} saving={saving} onChange={changeRate} onBulk={bulk} onSave={save} />}
      {tab === 'laporan' && <FinancialSummaryPanel transactions={[...txs, ...ledger]} />}

      {walkTarget && <WalkInBookingModal open court={walkTarget.court} hour={walkTarget.hour} unitPrice={walkTarget.unitPrice} maxHours={walkTarget.max} onClose={() => setWalkTarget(null)} onSubmit={doWalkIn} />}
      {checkin && <QrCheckInModal key={checkin.n} open bookings={bookings} courts={courts} initialCode={checkin.code} onClose={() => setCheckin(null)} onCheckIn={doCheckIn} />}
    </div>
  )
}