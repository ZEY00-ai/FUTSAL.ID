import { useState } from 'react'
import Card from '../ui/Card'
import Input from '../ui/Input'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import { POSITIONS } from '../../data/mockMabar'
import { useMabarStore } from '../../store/useMabarStore'
import { useAuthStore } from '../../store/useAuthStore'
import { normalizePhone } from '../../utils/format'

const skillLabel = ['', 'PEMULA', 'DASAR', 'MENENGAH', 'MAHIR', 'JAGO']

// me = peserta yang dikenali dari claim_token di perangkat ini (atau null)
export default function ZeroLoginJoinForm({ session, me, onUploadProof, onCancel }) {
  const joinSession = useMabarStore((s) => s.joinSession)
  const user = useAuthStore((s) => s.user)
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone ? user.phone.replace(/^62/, '') : '',
    position: user?.position || 'FLANK',
    skill: 3,
  })
  const [errors, setErrors] = useState({})

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  if (me) {
    const waitIdx = session.participants.filter((p) => p.status === 'waiting').findIndex((p) => p.id === me.id) + 1
    return (
      <Card variant="white" padding="lg" className="flex flex-col gap-gutter-md">
        <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <span className="font-mono text-label-md text-on-surface uppercase">KAMU SUDAH TERDAFTAR</span>
          <Badge variant={me.status === 'confirmed' ? 'lime' : 'error'}>
            {me.status === 'confirmed' ? 'MASUK KUOTA' : `ANTREAN #${waitIdx}`}
          </Badge>
        </header>
        <p className="font-body text-body-md text-on-surface-variant">
          <span className="text-on-surface">{me.name}</span> • {me.position} • skill {skillLabel[me.skill]}.{' '}
          {me.status === 'waiting' ? 'Kamu otomatis naik kuota bila ada peserta yang batal.' : me.paid ? 'Pembayaran sudah diverifikasi host.' : me.proofName ? 'Bukti terkirim, menunggu verifikasi host.' : 'Segera unggah bukti patungan.'}
        </p>
        <div className="flex flex-wrap gap-gutter-sm">
          {me.status === 'confirmed' && !me.paid && (
            <Button onClick={onUploadProof}>{me.proofName ? 'GANTI BUKTI BAYAR' : 'UNGGAH BUKTI BAYAR'}</Button>
          )}
          <Button variant="outlineDanger" onClick={onCancel}>BATAL IKUT</Button>
        </div>
        <p className="font-mono text-label-sm text-on-surface-variant uppercase">Identitasmu tersimpan di perangkat ini (claim token).</p>
      </Card>
    )
  }

  const submit = (ev) => {
    ev.preventDefault()
    const e = {}
    const phone = normalizePhone(form.phone)
    if (form.name.trim().length < 2) e.name = 'Nama minimal 2 karakter'
    if (form.phone.replace(/\D/g, '').length < 9) e.phone = 'Nomor WhatsApp tidak valid'
    else if (session.participants.some((p) => normalizePhone(p.phone) === phone)) e.phone = 'Nomor ini sudah terdaftar di sesi ini'
    setErrors(e)
    if (Object.keys(e).length) return
    const res = joinSession(session.shortCode, { name: form.name.trim(), phone, position: form.position, skill: form.skill })
    if (!res.ok) setErrors({ name: res.message })
  }

  const full = session.participants.filter((p) => p.status === 'confirmed').length >= session.quota

  return (
    <Card variant="white" padding="lg" className="flex flex-col gap-gutter-md">
      <header className="flex flex-col gap-gutter-xs">
        <span className="font-mono text-label-md text-primary uppercase">[ DAFTAR 30 DETIK • TANPA LOGIN ]</span>
        <h2 className="font-headline text-headline-md uppercase text-on-surface">{full ? 'KUOTA PENUH — MASUK ANTREAN' : 'AMANKAN SLOT MAINMU'}</h2>
        {full && <p className="font-body text-body-md text-on-surface-variant">Kamu tetap bisa daftar. Otomatis naik jika ada yang batal.</p>}
      </header>
      <form onSubmit={submit} className="flex flex-col gap-gutter-md" noValidate>
        <Input id="mj-name" label="Nama Panggilan" placeholder="Contoh: Raka" value={form.name} onChange={set('name')} error={errors.name} />
        <Input id="mj-wa" label="Nomor WhatsApp" prefix="+62" type="tel" placeholder="812-3456-7890" value={form.phone} onChange={set('phone')} error={errors.phone} hint="Dipakai untuk klaim statistik & kontak host." />
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-md text-on-surface-variant uppercase">Posisi</span>
          <div role="radiogroup" aria-label="Posisi" className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-xs">
            {POSITIONS.map((p) => (
              <button key={p} type="button" role="radio" aria-checked={form.position === p} onClick={() => setForm({ ...form, position: p })}
                className={`border-2 py-gutter-sm font-mono text-label-md uppercase ${form.position === p ? 'bg-primary text-on-primary border-obsidian' : 'bg-surface text-on-surface border-outline hover:border-primary'}`}>{p}</button>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-md text-on-surface-variant uppercase">Level Skill: <span className="text-primary">{skillLabel[form.skill]}</span></span>
          <div role="radiogroup" aria-label="Level skill" className="grid grid-cols-5 gap-gutter-xs">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" role="radio" aria-checked={form.skill === n} onClick={() => setForm({ ...form, skill: n })}
                className={`border-2 py-gutter-sm font-mono text-mono-sm tabular-nums ${form.skill === n ? 'bg-primary text-on-primary border-obsidian' : 'bg-surface text-on-surface border-outline hover:border-primary'}`}>{n}</button>
            ))}
          </div>
        </div>
        <Button type="submit" size="lg" full>{full ? 'MASUK ANTREAN →' : 'DAFTAR SEKARANG →'}</Button>
      </form>
    </Card>
  )
}