import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import Badge from '../../components/ui/Badge'
import Icon from '../../components/ui/Icon'
import { useAuthStore, ROLES } from '../../store/useAuthStore'

export const gorTabs = [
  { id: 'kalender', label: 'Kalender & Kasir', icon: 'calendar_month', ownerOnly: false },
  { id: 'member', label: 'Member Rutin', icon: 'repeat', ownerOnly: false },
  { id: 'tarif', label: 'Tarif & Lapangan', icon: 'payments', ownerOnly: true },
  { id: 'laporan', label: 'Laporan Keuangan', icon: 'receipt_long', ownerOnly: true },
]

export default function GorSidebarNav({ onNavigate }) {
  const [params] = useSearchParams()
  const active = params.get('tab') || 'kalender'
  const { user, switchGorRole, logout } = useAuthStore()
  const navigate = useNavigate()
  const isOwner = user?.role === ROLES.OWNER

  return (
    <div className="flex flex-col gap-gutter-lg h-full">
      <div className="flex flex-col gap-gutter-sm">
        <Link to="/" className="flex items-center gap-gutter-sm">
          <span className="font-display text-headline-sm uppercase text-on-surface">LAPANG.ID</span>
          <Badge variant="white">MITRA</Badge>
        </Link>
        <span className="font-mono text-label-sm text-on-surface-variant uppercase">{user?.venueName}</span>
      </div>

      <nav aria-label="Menu GOR" className="flex flex-col gap-gutter-xs">
        {gorTabs.map((t) => {
          const locked = t.ownerOnly && !isOwner
          const isActive = active === t.id
          return locked ? (
            <span key={t.id} className="flex items-center gap-gutter-sm border-2 border-outline px-gutter-md py-gutter-sm font-mono text-label-md uppercase text-on-surface-variant opacity-50 cursor-not-allowed" title="Hanya Owner GOR">
              <Icon name="lock" /> {t.label}
            </span>
          ) : (
            <Link
              key={t.id}
              to={`/gor?tab=${t.id}`}
              onClick={onNavigate}
              className={`flex items-center gap-gutter-sm border-2 px-gutter-md py-gutter-sm font-mono text-label-md uppercase ${isActive ? 'bg-primary text-on-primary border-obsidian' : 'border-outline text-on-surface hover:border-primary'}`}
            >
              <Icon name={t.icon} /> {t.label}
            </Link>
          )
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-gutter-sm border-t-2 border-outline pt-gutter-md">
        <span className="font-mono text-label-sm text-on-surface-variant uppercase">SIMULASI PERAN</span>
        <div className="grid grid-cols-2 gap-gutter-xs">
          {[[ROLES.OWNER, 'OWNER'], [ROLES.CASHIER, 'KASIR']].map(([r, l]) => (
            <button
              key={r}
              type="button"
              onClick={() => switchGorRole(r)}
              className={`border-2 py-gutter-xs font-mono text-label-sm uppercase ${user?.role === r ? 'bg-primary text-on-primary border-obsidian' : 'border-outline text-on-surface-variant hover:text-on-surface'}`}
            >
              {l}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => { logout(); navigate('/') }} className="flex items-center justify-center gap-gutter-xs border-2 border-outline py-gutter-xs font-mono text-label-sm uppercase text-on-surface-variant hover:text-error hover:border-error">
          <Icon name="logout" /> KELUAR
        </button>
      </div>
    </div>
  )
}