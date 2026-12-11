import { useState } from 'react'
import Card from '../ui/Card'
import Input from '../ui/Input'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import { CITIES, FLOOR_TYPES } from '../../data/mockVenues'
import { submitPartnership } from '../../services/bookingService'

const initial = { name: '', city: CITIES[0], address: '', courts: 3, floors: ['Vinyl'], owner: '', ownerWa: '' }

export default function GorPartnershipForm() {
  const [f, setF] = useState(initial)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [ticket, setTicket] = useState(null)

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const toggleFloor = (fl) =>
    setF({ ...f, floors: f.floors.includes(fl) ? f.floors.filter((x) => x !== fl) : [...f.floors, fl] })

  const submit = async (ev) => {
    ev.preventDefault()
    const e = {}
    if (f.name.trim().length < 3) e.name = 'Nama GOR minimal 3 karakter'
    if (f.address.trim().length < 8) e.address = 'Alamat terlalu singkat'
    if (!f.floors.length) e.floors = 'Pilih minimal satu jenis lantai'
    if (Number(f.courts) < 1) e.courts = 'Minimal 1 lapangan'
    if (f.owner.trim().length < 2) e.owner = 'Isi nama pengelola'
    if (f.ownerWa.replace(/\D/g, '').length < 9) e.ownerWa = 'Nomor WhatsApp tidak valid'
    setErrors(e)
    if (Object.keys(e).length) return
    setLoading(true)
    const res = await submitPartnership(f)
    setLoading(false)
    setTicket(res.ticket)
  }

  if (ticket) {
    return (
      <Card variant="lime" padding="lg" className="flex flex-col gap-gutter-md h-full justify-center">
        <Badge variant="lime" className="self-start">PENGAJUAN TERKIRIM</Badge>
        <h2 className="font-headline text-headline-md uppercase text-on-surface">TIM KAMI AKAN MENGHUBUNGI VIA WHATSAPP</h2>
        <p className="font-body text-body-md text-on-surface-variant">Nomor tiket pengajuan <span className="font-mono text-primary">{ticket}</span>. Verifikasi venue biasanya selesai 1×24 jam.</p>
        <Button variant="secondary" onClick={() => { setF(initial); setTicket(null) }} className="self-start">AJUKAN GOR LAIN</Button>
      </Card>
    )
  }

  return (
    <Card variant="white" padding="lg" className="flex flex-col gap-gutter-lg">
      <header className="flex flex-col gap-gutter-xs">
        <span className="font-mono text-label-md text-on-surface uppercase">[ PENDAFTARAN VENUE ]</span>
        <h2 className="font-headline text-headline-md uppercase text-on-surface">FORMULIR PENDAFTARAN MITRA GOR</h2>
      </header>
      <form onSubmit={submit} className="flex flex-col gap-gutter-md" noValidate>
        <Input id="gor-name" label="Nama GOR" placeholder="Contoh: Arena Futsal Padang" value={f.name} onChange={set('name')} error={errors.name} />
        <Input id="gor-city" as="select" label="Kota Lokasi" value={f.city} onChange={set('city')}>
          {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </Input>
        <Input id="gor-address" label="Alamat Lengkap GOR" placeholder="Contoh: Jl. Khatib Sulaiman No. 45, Padang Utara" value={f.address} onChange={set('address')} error={errors.address} />
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-md text-on-surface-variant uppercase">Jumlah & Jenis Lantai Lapangan</span>
          <div className="flex flex-wrap items-stretch gap-gutter-sm">
            <input type="number" min="1" aria-label="Jumlah lapangan" value={f.courts} onChange={set('courts')} className="w-20 bg-surface border-2 border-outline px-gutter-md py-gutter-sm font-mono text-mono-sm text-on-surface focus:border-primary focus:outline-none" />
            <div role="group" aria-label="Jenis lantai lapangan" className="flex flex-wrap gap-gutter-sm">
              {FLOOR_TYPES.map((fl) => (
                <button key={fl} type="button" aria-pressed={f.floors.includes(fl)} onClick={() => toggleFloor(fl)}
                  className={`border-2 px-gutter-md font-mono text-label-md uppercase ${f.floors.includes(fl) ? 'bg-primary text-on-primary border-obsidian' : 'bg-surface text-on-surface border-outline hover:border-primary'}`}>
                  {fl === 'Sintetis' ? 'RUMPUT SINTETIS' : fl}
                </button>
              ))}
            </div>
          </div>
          {(errors.courts || errors.floors) && <span role="alert" className="font-mono text-label-sm text-error uppercase">{errors.courts || errors.floors}</span>}
        </div>
        <Input id="gor-owner" label="Nama Pemilik / Pengelola" placeholder="Contoh: Hendra Saputra" value={f.owner} onChange={set('owner')} error={errors.owner} />
        <Input id="gor-wa" label="Nomor WhatsApp Pengelola" prefix="+62" type="tel" placeholder="812-3456-7890" value={f.ownerWa} onChange={set('ownerWa')} error={errors.ownerWa} />
        <Button type="submit" size="lg" full disabled={loading}>{loading ? 'MENGIRIM…' : 'KIRIM PENGAJUAN MITRA →'}</Button>
      </form>
    </Card>
  )
}