import { useState } from 'react'
import Modal from '../ui/Modal'
import Input from '../ui/Input'
import Button from '../ui/Button'
import { formatHour, formatRupiah } from '../../utils/format'

export default function WalkInBookingModal({ open, onClose, court, hour, unitPrice, maxHours, onSubmit }) {
  const [f, setF] = useState({ name: '', duration: 1, method: 'TUNAI' })
  const [error, setError] = useState('')
  const total = unitPrice * Number(f.duration)

  const submit = (e) => {
    e.preventDefault()
    if (f.name.trim().length < 2) return setError('Isi nama pelanggan')
    onSubmit({ name: f.name.trim(), duration: Number(f.duration), method: f.method, total })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} eyebrow="[ KASIR • WALK-IN ]" title={`${court.name} • ${formatHour(hour)}`}
      footer={<><Button variant="secondary" onClick={onClose}>BATAL</Button><Button type="submit" form="walkin">TERIMA {formatRupiah(total)}</Button></>}>
      <form id="walkin" onSubmit={submit} className="flex flex-col gap-gutter-md" noValidate>
        <Input id="wi-name" label="Nama Pelanggan" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} error={error} />
        <div className="grid grid-cols-2 gap-gutter-md">
          <Input id="wi-dur" as="select" label="Durasi" value={f.duration} onChange={(e) => setF({ ...f, duration: e.target.value })}>
            {Array.from({ length: maxHours }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n} jam</option>)}
          </Input>
          <Input id="wi-method" as="select" label="Pembayaran" value={f.method} onChange={(e) => setF({ ...f, method: e.target.value })}>
            <option>TUNAI</option><option>QRIS</option>
          </Input>
        </div>
        <div className="border-2 border-primary bg-surface px-gutter-md py-gutter-sm flex items-center justify-between">
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">TOTAL ({formatRupiah(unitPrice)}/JAM)</span>
          <span className="font-mono text-mono-md text-primary tabular-nums">{formatRupiah(total)}</span>
        </div>
      </form>
    </Modal>
  )
}