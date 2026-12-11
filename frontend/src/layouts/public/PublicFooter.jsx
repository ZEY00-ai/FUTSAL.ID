import { Link } from 'react-router-dom'

const links = [
  { to: '/', label: 'Beranda' },
  { to: '/mitra-gor', label: 'Mitra GOR' },
  { to: '/aturan-main', label: 'Aturan Main' },
  { to: '/pembuat', label: 'Tentang Pembuat' },
]

export default function PublicFooter() {
  return (
    <footer className="bg-surface border-t-2 border-outline">
      <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md">
        <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-sm sm:gap-gutter-md">
          <span className="font-display text-headline-sm uppercase text-on-surface">LAPANG.ID</span>
          <span className="font-body text-body-md text-on-surface-variant">
            Dirancang sebagai ekosistem digital komunitas futsal &amp; pengelola GOR.
          </span>
        </div>
        <nav aria-label="Navigasi footer" className="flex flex-wrap items-center gap-gutter-lg">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="font-mono text-label-md uppercase text-on-surface-variant hover:text-primary">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}