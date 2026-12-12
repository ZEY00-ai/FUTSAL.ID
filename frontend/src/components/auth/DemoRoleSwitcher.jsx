import { useNavigate } from 'react-router-dom'
import Card from '../ui/Card'
import Button from '../ui/Button'
import { useAuthStore, ROLES, roleHome } from '../../store/useAuthStore'

const roles = [
  { role: ROLES.PLAYER, label: 'PEMAIN', sub: 'Booking, mabar, sparring, skor' },
  { role: ROLES.OWNER, label: 'OWNER GOR', sub: 'Akses penuh 4 tab panel' },
  { role: ROLES.CASHIER, label: 'KASIR GOR', sub: 'Kalender & kasir saja' },
  { role: ROLES.SUPER_ADMIN, label: 'SUPER ADMIN', sub: 'Kelola seluruh platform' },
]

export default function DemoRoleSwitcher() {
  const loginDemo = useAuthStore((s) => s.loginDemo)
  const navigate = useNavigate()

  const enter = (role) => {
    const user = loginDemo(role)
    navigate(roleHome(user.role))
  }

  return (
    <Card variant="inset" className="flex flex-col gap-gutter-sm border-dashed">
      <span className="font-mono text-label-sm text-on-surface-variant uppercase">[ MODE DEMO • LEWATI OTP ]</span>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-sm">
        {roles.map((r) => (
          <Button key={r.role} variant="secondary" onClick={() => enter(r.role)} className="flex-col items-start !justify-start text-left gap-0">
            <span>{r.label}</span>
            <span className="font-body normal-case text-label-sm text-on-surface-variant font-normal">{r.sub}</span>
          </Button>
        ))}
      </div>
    </Card>
  )
}