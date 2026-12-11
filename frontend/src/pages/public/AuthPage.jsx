import { useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import AuthTabs from '../../components/auth/AuthTabs'
import OtpRegisterForm from '../../components/auth/OtpRegisterForm'
import ZeroLoginClaimBox from '../../components/auth/ZeroLoginClaimBox'
import DemoRoleSwitcher from '../../components/auth/DemoRoleSwitcher'
import Card from '../../components/ui/Card'
import Icon from '../../components/ui/Icon'
import { useAuthStore, roleHome } from '../../store/useAuthStore'

export default function AuthPage() {
  const [params] = useSearchParams()
  const [mode, setMode] = useState(params.get('mode') === 'masuk' ? 'masuk' : 'daftar')
  const user = useAuthStore((s) => s.user)
  const navigate = useNavigate()

  if (user) return <Navigate to={params.get('redirect') || roleHome(user.role)} replace />

  return (
    <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-xl lg:py-section grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-start">
      <section className="flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-gutter-md">
          <span className="font-mono text-label-md text-primary uppercase">[ AKSES PORTAL KOMUNITAS ]</span>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl uppercase text-on-surface text-balance">MASUK KE ARENA DALAM 30 DETIK.</h1>
          <ul className="flex flex-col gap-gutter-sm">
            {['Cek slot GOR kosong & kunci jadwal DP 10 menit', 'Pasang tantangan sparring & kelola skuad tim'].map((t) => (
              <li key={t} className="flex items-start gap-gutter-sm">
                <Icon name="check_box" className="text-primary text-title-md shrink-0" />
                <span className="font-body text-body-md text-on-surface">{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <ZeroLoginClaimBox />
      </section>

      <section className="flex flex-col gap-gutter-md">
        <Card variant="white" padding="lg" className="flex flex-col gap-gutter-lg">
          <AuthTabs value={mode} onChange={setMode} />
          <OtpRegisterForm key={mode} mode={mode} onSuccess={(u) => navigate(params.get('redirect') || roleHome(u.role))} />
          <Link to="/mitra-gor#pengajuan" className="font-body text-body-md text-on-surface-variant hover:text-primary border-t-2 border-outline pt-gutter-md">
            Pengelola GOR baru? <span className="text-primary underline">Ajukan Kemitraan GOR di sini</span>
          </Link>
        </Card>
        <DemoRoleSwitcher />
      </section>
    </div>
  )
}