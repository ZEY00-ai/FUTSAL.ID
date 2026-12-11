import { useState } from 'react'
import Modal from '../ui/Modal'
import Input from '../ui/Input'
import Button from '../ui/Button'
import { useMabarStore } from '../../store/useMabarStore'
import { useAuthStore } from '../../store/useAuthStore'
import { formatRupiah, toISODate } from '../../utils/format'

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 24)

export default function CreateMabarModal({ open, onClose, defaults = {}, onCreated }) {
  const user = useAuthStore((s) => s.user)
  const createSession = useMabarStore((s) => s.createSession)
  const [f, setF] = useState({
    title: 'MABAR SERU', venueName: defaults.venueName || '', courtName: defaults.courtName || '',
    dateISO: defaults.dateISO || toISODate(), startTime: defaults.startTime || '19:00', endTime: defaults.endTime || '21:00',
    quota: 10, totalCost: defaults.totalCost || 300000, teamCount: 2,
    bank: 'BCA', accountNumber: '', accountName: user?.name?.toUpperCase() || '',
  })
  const [errors, setErrors] = useState({})
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const perPerson = Math.ceil(Number(f.totalCost) / Math.max(1, Number(f.quota)) / 1000) * 1000

  const submit = (ev) => {
    ev.preventDefault()
    const e = {}
    if (f.title.trim().length < 3) e.title = 'Judul minimal 3 karakter'
    if (!f.venueName.trim()) e.venueName = 'Isi nama GOR'
    if (Number(f.quota) < 4 || Number(f.quota) > 30) e.quota = 'Kuota 4–30'
    if (Number(f.totalCost) < 10000) e.totalCost = 'Biaya tidak valid'
    if (f.startTime >= f.endTime) e.endTime = 'Jam selesai harus setelah jam mulai'
    if (f.accountNumber.replace(/\D/g, '').length < 6) e.accountNumber = 'Nomor rekening tidak valid'
    setErrors(e)
    if (Object.keys(e).length) return
    const session = createSession({
      shortCode: `${slug(f.title)}-${Math.random().toString(36).slice(2, 5)}`,
      title: f.title.trim().toUpperCase(), hostName: user.name, hostPhone: user.phone,
      venueName: f.venueName.trim(), courtName: f.courtName.trim() || '-', city: user.city,
      dateISO: f.dateISO, startTime: f.startTime, endTime: f.endTime,
      quota: Number(f.quota), totalCost: Number(f.totalCost), teamCount: Number(f.teamCount),
      paymentInfo: { bank: f.bank, accountNumber: f.accountNumber, accountName: f.accountName.toUpperCase() },
      participants: [{
        id: 'host-' + Date.now(), name: user.name, phone: user.phone, position: user.position || 'FLANK', skill: 4,
        paid: true, proofName: 'host', status: 'confirmed', joinedAt: Date.now(),
      }],
    })
    onCreated?.(session)
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} eyebrow="[ OPEN MABAR ]" title="BUAT LINK MABAR"
      footer={<><Button variant="secondary" onClick={onClose}>BATAL</Button><Button type="submit" form="create-mabar">BUAT LINK →</Button></>}>
      <form id="create-mabar" onSubmit={submit} className="flex flex-col gap-gutter-md" noValidate>
        <Input id="cm-title" label="Judul Mabar" value={f.title} onChange={set('title')} error={errors.title} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <Input id="cm-venue" label="Nama GOR" value={f.venueName} onChange={set('venueName')} error={errors.venueName} />
          <Input id="cm-court" label="Lapangan" value={f.courtName} onChange={set('courtName')} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
          <Input id="cm-date" type="date" label="Tanggal" value={f.dateISO} onChange={set('dateISO')} />
          <Input id="cm-start" type="time" label="Mulai" value={f.startTime} onChange={set('startTime')} />
          <Input id="cm-end" type="time" label="Selesai" value={f.endTime} onChange={set('endTime')} error={errors.endTime} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
          <Input id="cm-quota" type="number" label="Kuota" value={f.quota} onChange={set('quota')} error={errors.quota} />
          <Input id="cm-cost" type="number" label="Total Biaya (Rp)" value={f.totalCost} onChange={set('totalCost')} error={errors.totalCost} />
          <Input id="cm-teams" as="select" label="Jumlah Tim" value={f.teamCount} onChange={set('teamCount')}><option value={2}>2 Tim</option><option value={3}>3 Tim</option></Input>
        </div>
        <div className="border-2 border-primary bg-surface px-gutter-md py-gutter-sm flex items-center justify-between">
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">PATUNGAN / ORANG</span>
          <span className="font-mono text-mono-md text-primary tabular-nums">{formatRupiah(isFinite(perPerson) ? perPerson : 0)}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
          <Input id="cm-bank" label="Bank / E-Wallet" value={f.bank} onChange={set('bank')} />
          <Input id="cm-acc" label="No. Rekening" value={f.accountNumber} onChange={set('accountNumber')} error={errors.accountNumber} />
          <Input id="cm-name" label="Atas Nama" value={f.accountName} onChange={set('accountName')} />
        </div>
      </form>
    </Modal>
  )
}