import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import Badge from '../../components/ui/Badge'
import Icon from '../../components/ui/Icon'
import { useAuthStore } from '../../store/useAuthStore'
import { useAdminStore } from '../../store/useAdminStore'

export const adminTabs = [
  { id: 'ringkasan', label: 'Ringkasan', icon: 'dashboard' },
  { id: 'mitra', label: 'Mitra GOR', icon: 'storefront' },
  { id: 'pengguna', label: 'Pengguna', icon: 'group' },
  { id: 'moderasi', label: 'Moderasi', icon: 'flag' },
  { id: 'komisi', label: 'Komisi & Pengaturan', icon: 'tune' },
  { id: 'audit', label: 'Log Aktivitas', icon: 'history' },
]

export default function AdminSidebarNav({ onNavigate }) {
  const [params] = useSearchParams()
  const active = params.get('tab') || 'ringkasan'
  const logout = useAuthStore((s) => s.logout)
  const navigate = useNavigate()
  const pending = useAdminStore((s) => s.partnerRequests.filter((r) => r.status === 'pending').length)
  const open = useAdminStore((s) => s.reports.filter((r) => r.status === 'open').length)
  const badge = { mitra: pending, moderasi: open }

  return (
    <div className="flex flex-col gap-gutter-lg h-full">
      <div className="flex flex-col gap-gutter-sm">
        <Link to="/" className="flex items-center gap-gutter-sm">
          <span className="font-display text-headline-sm uppercase text-on-surface">LAPANG.ID</span>
          <Badge variant="error">ADMIN</Badge>
        </Link>
        <span className="font-mono text-label-sm text-on-surface-variant uppercase">PUSAT KENDALI PLATFORM</span>
      </div>
      <nav aria-label="Menu admin" className="flex flex-col gap-gutter-xs">
        {adminTabs.map((t) => (
          <Link key={t.id} to={`/admin?tab=${t.id}`} onClick={onNavigate}
            className={`flex items-center gap-gutter-sm border-2 px-gutter-md py-gutter-sm font-mono text-label-md uppercase ${active === t.id ? 'bg-primary text-on-primary border-obsidian' : 'border-outline text-on-surface hover:border-primary'}`}>
            <Icon name={t.icon} /> <span className="flex-1">{t.label}</span>
            {badge[t.id] > 0 && <span className="bg-error text-on-error border border-obsidian px-gutter-xs font-mono text-label-sm tabular-nums">{badge[t.id]}</span>}
          </Link>
        ))}
      </nav>
      <div className="mt-auto border-t-2 border-outline pt-gutter-md">
        <button type="button" onClick={() => { logout(); navigate('/') }} className="w-full flex items-center justify-center gap-gutter-xs border-2 border-outline py-gutter-xs font-mono text-label-sm uppercase text-on-surface-variant hover:text-error hover:border-error">
          <Icon name="logout" /> KELUAR
        </button>
      </div>
    </div>
  )
}