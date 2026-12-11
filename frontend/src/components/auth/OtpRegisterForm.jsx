import { useEffect, useState } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'
import { CITIES } from '../../data/mockVenues'
import { POSITIONS } from '../../data/mockMabar'
import { useAuthStore, DEMO_OTP } from '../../store/useAuthStore'

// mode: 'daftar' | 'masuk'  (parent memakai key={mode} agar form ter-reset saat tab berganti)
export default function OtpRegisterForm({ mode, onSuccess }) {
  const requestOtp = useAuthStore((s) => s.requestOtp)
  const verifyOtp = useAuthStore((s) => s.verifyOtp)

  const [step, setStep] = useState('form')
  const [form, setForm] = useState({ name: '', phone: '', city: CITIES[0], position: 'FLANK' })
  const [otp, setOtp] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [cooldown, setCooldown] = useState(0)

  const isDaftar = mode === 'daftar'
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  useEffect(() => {
    if (cooldown <= 0) return undefined
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000)
    return () => clearTimeout(t)
  }, [cooldown])

  const validate = () => {
    const e = {}
    if (isDaftar && form.name.trim().length < 2) e.name = 'Nama minimal 2 karakter'
    const digits = form.phone.replace(/\D/g, '')
    if (digits.length < 9 || digits.length > 13) e.phone = 'Nomor WhatsApp tidak valid'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const send = async (ev) => {
    ev?.preventDefault()
    if (!validate()) return
    setLoading(true)
    await requestOtp(form)
    setLoading(false)
    setCooldown(60)
    setStep('otp')
  }

  const verify = (ev) => {
    ev.preventDefault()
    const res = verifyOtp(otp)
    if (!res.ok) { setErrors({ otp: res.message }); return }
    onSuccess?.(res.user)
  }

  if (step === 'otp') {
    return (
      <form onSubmit={verify} className="flex flex-col gap-gutter-md">
        <p className="font-body text-body-md text-on-surface-variant">
          Kode 6 digit dikirim ke WhatsApp <span className="font-mono text-on-surface">+{form.phone.replace(/\D/g, '').replace(/^0/, '62')}</span>.
          <span className="block font-mono text-label-sm text-primary uppercase mt-gutter-xs">KODE DEMO: {DEMO_OTP}</span>
        </p>
        <Input
          id="otp" label="Kode OTP" inputMode="numeric" maxLength={6} placeholder="••••••"
          value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
          error={errors.otp} className="font-mono text-mono-md tracking-[0.5em] text-center"
        />
        <Button type="submit" size="lg" full disabled={otp.length !== 6}>VERIFIKASI & MASUK →</Button>
        <div className="flex items-center justify-between">
          <button type="button" onClick={() => setStep('form')} className="font-mono text-label-sm uppercase text-on-surface-variant hover:text-primary">← UBAH NOMOR</button>
          <button type="button" onClick={send} disabled={cooldown > 0} className="font-mono text-label-sm uppercase text-on-surface-variant hover:text-primary disabled:opacity-50 tabular-nums">
            {cooldown > 0 ? `KIRIM ULANG ${cooldown}s` : 'KIRIM ULANG'}
          </button>
        </div>
      </form>
    )
  }

  return (
    <form onSubmit={send} className="flex flex-col gap-gutter-md" noValidate>
      {isDaftar && (
        <Input id="reg-name" label="Nama Panggilan / Lapangan" placeholder="Contoh: Raka Pratama" value={form.name} onChange={set('name')} error={errors.name} />
      )}
      <Input id="wa" label={isDaftar ? 'Nomor WhatsApp Aktif' : 'Nomor WhatsApp Terdaftar'} prefix="+62" type="tel" placeholder="812-3456-7890" value={form.phone} onChange={set('phone')} error={errors.phone} />
      {isDaftar && (
        <>
          <Input id="reg-city" as="select" label="Kota Domisili" value={form.city} onChange={set('city')}>
            {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </Input>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-md text-on-surface-variant uppercase">Posisi Favorit</span>
            <div role="radiogroup" aria-label="Posisi Favorit" className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
              {POSITIONS.map((p) => (
                <button
                  key={p} type="button" role="radio" aria-checked={form.position === p}
                  onClick={() => setForm({ ...form, position: p })}
                  className={`border-2 py-gutter-sm font-mono text-label-md uppercase ${form.position === p ? 'bg-primary text-on-primary border-obsidian' : 'bg-surface text-on-surface border-outline hover:border-primary'}`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
      <Button type="submit" size="lg" full disabled={loading}>{loading ? 'MENGIRIM…' : 'KIRIM KODE OTP WHATSAPP →'}</Button>
    </form>
  )
}