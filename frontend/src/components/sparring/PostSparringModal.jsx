import { useState } from 'react'
import Modal from '../ui/Modal'
import Input from '../ui/Input'
import Button from '../ui/Button'
import { mockVenues } from '../../data/mockVenues'
import { SPARRING_LEVELS, COST_SCHEMES } from '../../data/mockSparring'
import { toISODate } from '../../utils/format'

const OTHER = '__other'

export default function PostSparringModal({ open, onClose, onSubmit, team, defaults = {} }) {
  const partner = mockVenues.find((v) => v.name === defaults.venueName)
  const [f, setF] = useState({
    venue: partner ? partner.name : defaults.venueName ? OTHER : mockVenues[0].name,
    otherVenue: partner ? '' : defaults.venueName || '',
    court: defaults.courtName || '',
    dateISO: defaults.dateISO || toISODate(),
    start: defaults.start || '20:00', end: defaults.end || '21:00',
    level: team.level, scheme: '50:50', fee: defaults.fee || 200000,
  })
  const [errors, setErrors] = useState({})
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const venueName = f.venue === OTHER ? f.otherVenue.trim() : f.venue
  const partnerVenue = mockVenues.find((v) => v.name === venueName)
  const verified = !!partnerVenue?.verified

  const submit = (ev) => {
    ev.preventDefault()
    const e = {}
    if (!venueName) e.otherVenue = 'Isi nama lapangan'
    if (!f.court.trim()) e.court = 'Isi nama lapangan / court'
    if (f.start >= f.end) e.end = 'Jam selesai harus setelah mulai'
    if (Number(f.fee) < 10000) e.fee = 'Biaya tidak valid'
    setErrors(e)
    if (Object.keys(e).length) return
    onSubmit({
      teamName: team.name, city: partnerVenue?.city || team.city, level: f.level, dateISO: f.dateISO,
      time: `${f.start} - ${f.end}`, venueName, courtName: f.court.trim().toUpperCase(),
      scheme: f.scheme, fee: Number(f.fee), verifiedCourt: verified,
    })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} eyebrow="[ PAPAN SPARRING ]" title="POSTING JADWAL TANDING"
      footer={<><Button variant="secondary" onClick={onClose}>BATAL</Button><Button type="submit" form="post-sparring">POSTING →</Button></>}>
      <form id="post-sparring" onSubmit={submit} className="flex flex-col gap-gutter-md" noValidate>
        <Input id="ps-venue" as="select" label="Lapangan" value={f.venue} onChange={set('venue')}>
          {mockVenues.map((v) => <option key={v.id} value={v.name}>{v.name} — {v.city}</option>)}
          <option value={OTHER}>Lapangan lain (non-mitra)</option>
        </Input>
        {f.venue === OTHER && <Input id="ps-other" label="Nama Lapangan" value={f.otherVenue} onChange={set('otherVenue')} error={errors.otherVenue} />}
        <Input id="ps-court" label="Court / Lapangan" placeholder="Contoh: LAPANGAN 1" value={f.court} onChange={set('court')} error={errors.court} />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
          <Input id="ps-date" type="date" label="Tanggal" value={f.dateISO} onChange={set('dateISO')} />
          <Input id="ps-start" type="time" label="Mulai" value={f.start} onChange={set('start')} />
          <Input id="ps-end" type="time" label="Selesai" value={f.end} onChange={set('end')} error={errors.end} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
          <Input id="ps-level" as="select" label="Level" value={f.level} onChange={set('level')}>{SPARRING_LEVELS.map((l) => <option key={l}>{l}</option>)}</Input>
          <Input id="ps-scheme" as="select" label="Skema Biaya" value={f.scheme} onChange={set('scheme')}>{COST_SCHEMES.map((l) => <option key={l}>{l}</option>)}</Input>
          <Input id="ps-fee" type="number" label="Biaya Lapangan (Rp)" value={f.fee} onChange={set('fee')} error={errors.fee} />
        </div>
        <div className={`border-2 px-gutter-md py-gutter-sm font-mono text-label-md uppercase ${verified ? 'border-primary text-primary' : 'border-outline text-on-surface-variant'}`}>
          {verified ? '✓ LAPANGAN TERVERIFIKASI — LENCANA AKAN TAMPIL' : 'LAPANGAN NON-MITRA — TANPA LENCANA TERVERIFIKASI'}
        </div>
      </form>
    </Modal>
  )
}