import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Icon from '../../components/ui/Icon'
import { useAuthStore, roleHome } from '../../store/useAuthStore'

const links = [
  { to: '/#ekosistem', label: 'Ekosistem', hash: true },
  { to: '/mitra-gor', label: 'Mitra GOR' },
  { to: '/aturan-main', label: 'Aturan Main' },
  { to: '/pembuat', label: 'Pembuat' },
]

const linkCls = ({ isActive }) =>
  `font-label text-label-lg uppercase transition-colors duration-state-change ${isActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`

export default function PublicNavbar() {
  const [open, setOpen] = useState(false)
  const user = useAuthStore((s) => s.user)

  return (
    <header className="sticky top-0 z-50 bg-surface border-b-2 border-outline">
      <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
        <Link to="/" className="flex items-center gap-gutter-sm shrink-0">
          <span className="font-display text-headline-md uppercase tracking-tight text-on-surface">LAPANG.ID</span>
          <Badge variant="lime" className="hidden sm:inline-flex">EKOSISTEM</Badge>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-gutter-xl">
          {links.map((l) =>
            l.hash ? (
              <Link key={l.to} to={l.to} className="font-label text-label-lg uppercase text-on-surface-variant hover:text-primary transition-colors duration-state-change">
                {l.label}
              </Link>
            ) : (
              <NavLink key={l.to} to={l.to} className={linkCls}>{l.label}</NavLink>
            ),
          )}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <Button to={user ? roleHome(user.role) : '/auth'} className="hidden sm:inline-flex">
            {user ? 'BUKA PORTAL' : 'MASUK / DAFTAR'}
          </Button>
          <button
            type="button"
            className="md:hidden border-2 border-outline text-on-surface p-gutter-xs"
            aria-label="Buka menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Menu mobile" className="md:hidden border-t-2 border-outline bg-surface-container px-gutter-lg py-gutter-md flex flex-col gap-gutter-md">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="font-label text-label-lg uppercase text-on-surface hover:text-primary">
              {l.label}
            </Link>
          ))}
          <Button to={user ? roleHome(user.role) : '/auth'} onClick={() => setOpen(false)} full>
            {user ? 'BUKA PORTAL' : 'MASUK / DAFTAR'}
          </Button>
        </nav>
      )}
    </header>
  )
}