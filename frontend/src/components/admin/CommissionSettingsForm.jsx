import { useState } from 'react'
import Card from '../ui/Card'
import Input from '../ui/Input'
import Button from '../ui/Button'
import { formatRupiah } from '../../utils/format'

export default function CommissionSettingsForm({ settings, gmv, onSave }) {
  const [f, setF] = useState(settings)
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(false)
  const set = (k) => (e) => { setSaved(false); setF({ ...f, [k]: e.target.value }) }

  const submit = (ev) => {
    ev.preventDefault()
    const n = { commissionRate: Number(f.commissionRate), dpPercent: Number(f.dpPercent), lockMinutes: Number(f.lockMinutes) }
    const e = {}
    if (!(n.commissionRate >= 0 && n.commissionRate <= 30)) e.commissionRate = 'Komisi 0–30%'
    if (!(n.dpPercent >= 10 && n.dpPercent <= 100)) e.dpPercent = 'DP 10–100%'
    if (!(n.lockMinutes >= 3 && n.lockMinutes <= 30)) e.lockMinutes = 'Kunci 3–30 menit'
    setErrors(e)
    if (Object.keys(e).length) return
    onSave(n); setSaved(true)
  }

  return (
    <Card variant="elevated" padding="lg" className="flex flex-col gap-gutter-md max-w-2xl">
      <header className="flex flex-col gap-gutter-xs"><span className="font-mono text-label-sm text-primary uppercase">[ PENGATURAN PLATFORM ]</span><h2 className="font-headline text-headline-md uppercase text-on-surface">KOMISI & ATURAN BOOKING</h2></header>
      <form onSubmit={submit} className="flex flex-col gap-gutter-md" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
          <Input id="cs-rate" type="number" label="Komisi Platform (%)" value={f.commissionRate} onChange={set('commissionRate')} error={errors.commissionRate} />
          <Input id="cs-dp" type="number" label="DP Booking (%)" value={f.dpPercent} onChange={set('dpPercent')} error={errors.dpPercent} />
          <Input id="cs-lock" type="number" label="Kunci Slot (menit)" value={f.lockMinutes} onChange={set('lockMinutes')} error={errors.lockMinutes} />
        </div>
        <div className="border-2 border-primary bg-surface px-gutter-md py-gutter-sm flex items-center justify-between">
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">ESTIMASI PENDAPATAN PLATFORM / BULAN</span>
          <span className="font-mono text-mono-md text-primary tabular-nums">{formatRupiah(Math.round((gmv * (Number(f.commissionRate) || 0)) / 100))}</span>
        </div>
        <p className="font-body text-label-sm text-on-surface-variant">Komisi langsung memengaruhi angka di Ringkasan. DP dan durasi kunci tersimpan, lalu diterapkan ke sistem booking setelah backend Laravel terhubung.</p>
        <div className="flex items-center gap-gutter-sm"><Button type="submit">SIMPAN PENGATURAN</Button>{saved && <span role="status" className="font-mono text-label-sm text-primary uppercase">TERSIMPAN ✓</span>}</div>
      </form>
    </Card>
  )
}