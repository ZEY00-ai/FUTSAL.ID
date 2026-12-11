import { Link, NavLink, useNavigate } from 'react-router-dom'
import Badge from '../../components/ui/Badge'
import Icon from '../../components/ui/Icon'
import { useAuthStore } from '../../store/useAuthStore'
import { appNavItems } from './MobileBottomNav'

export default function AppTopBar() {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <header className="sticky top-0 z-40 bg-surface border-b-2 border-outline">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-gutter-sm flex items-center justify-between gap-gutter-md">
        <Link to="/app/booking" className="flex items-center gap-gutter-sm shrink-0">
          <span className="font-display text-headline-sm uppercase text-on-surface">LAPANG.ID</span>
          <Badge variant="lime" className="hidden sm:inline-flex">{user?.city?.replace('Kota ', '') || 'KOTA'}</Badge>
        </Link>

        <nav aria-label="Navigasi aplikasi" className="hidden md:flex items-center gap-gutter-lg">
          {appNavItems.map((i) => (
            <NavLink
              key={i.to}
              to={i.to}
              className={({ isActive }) =>
                `font-label text-label-md uppercase border-b-2 pb-gutter-xs transition-colors ${isActive ? 'text-primary border-primary' : 'text-on-surface-variant border-transparent hover:text-on-surface'}`
              }
            >
              {i.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <span className="hidden sm:flex flex-col items-end leading-tight">
            <span className="font-body text-body-md text-on-surface">{user?.name}</span>
            <span className="font-mono text-label-sm text-on-surface-variant uppercase">PEMAIN</span>
          </span>
          <button type="button" onClick={handleLogout} aria-label="Keluar" className="border-2 border-outline text-on-surface-variant hover:text-error hover:border-error p-gutter-xs">
            <Icon name="logout" />
          </button>
        </div>
      </div>
    </header>
  )
}