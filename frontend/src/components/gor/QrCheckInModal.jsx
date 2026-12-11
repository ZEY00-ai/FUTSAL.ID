import { useState } from 'react'
import Modal from '../ui/Modal'
import Input from '../ui/Input'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import { formatHour, formatRupiah } from '../../utils/format'

export default function QrCheckInModal({ open, onClose, bookings, courts, initialCode = '', onCheckIn }) {
  const [code, setCode] = useState(initialCode)
  const [found, setFound] = useState(() => bookings.find((b) => b.code === initialCode) || null)
  const [error, setError] = useState('')
  const pending = bookings.filter((b) => b.source !== 'MEMBER' && !b.checkedIn).slice(0, 4)
  const courtName = (id) => courts.find((c) => c.id === id)?.name

  const search = (value = code) => {
    const c = value.trim().toUpperCase()
    const b = bookings.find((x) => x.code === c)
    setCode(c)
    if (!c) { setFound(null); return setError('Masukkan atau pindai kode tiket.') }
    if (!b) { setFound(null); return setError('Kode tidak ditemukan untuk tanggal ini.') }
    if (b.checkedIn) { setFound(b); return setError('Tiket ini sudah check-in.') }
    setError(''); setFound(b)
  }

  const remaining = found ? found.price - found.dp : 0
  return (
    <Modal open={open} onClose={onClose} eyebrow="[ KASIR ]" title="CHECK-IN E-TIKET"
      footer={<><Button variant="secondary" onClick={onClose}>TUTUP</Button><Button disabled={!found || found.checkedIn} onClick={() => { onCheckIn(found); onClose() }}>CHECK-IN & TERIMA {formatRupiah(remaining)}</Button></>}>
      <form onSubmit={(e) => { e.preventDefault(); search() }} className="flex flex-col gap-gutter-sm">
        <Input id="ck-code" label="Kode tiket (hasil pindai QR)" placeholder="LPG-A1-1923" value={code} onChange={(e) => setCode(e.target.value)} error={error} />
        <Button type="submit" variant="secondary">CARI TIKET</Button>
      </form>
      {pending.length > 0 && (
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">Simulasi pindai (tiket menunggu)</span>
          <div className="flex flex-wrap gap-gutter-xs">
            {pending.map((b) => <button key={b.id} type="button" onClick={() => search(b.code)} className="border-2 border-outline px-gutter-sm py-gutter-xs font-mono text-label-sm hover:border-primary">{b.code}</button>)}
          </div>
        </div>
      )}
      {found && (
        <div className="border-2 border-primary bg-surface p-gutter-md flex flex-col gap-gutter-xs">
          <div className="flex items-center justify-between"><span className="font-headline text-headline-sm uppercase text-on-surface">{found.name}</span><Badge variant={found.checkedIn ? 'muted' : 'lime'}>{found.checkedIn ? 'SUDAH CHECK-IN' : 'VALID'}</Badge></div>
          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">{courtName(found.courtId)} • {formatHour(found.hour)} - {formatHour(found.hour + 1)}</span>
          <span className="font-mono text-mono-sm text-primary tabular-nums">DP {formatRupiah(found.dp)} • SISA {formatRupiah(remaining)}</span>
        </div>
      )}
    </Modal>
  )
}