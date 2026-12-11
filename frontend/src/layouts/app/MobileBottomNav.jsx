import { NavLink } from 'react-router-dom'
import Icon from '../../components/ui/Icon'

export const appNavItems = [
  { to: '/app/booking', label: 'Booking', icon: 'event_available' },
  { to: '/app/arena-mabar', label: 'Mabar', icon: 'groups' },
  { to: '/app/sparring', label: 'Sparring', icon: 'sports_kabaddi' },
  { to: '/app/live-scoreboard', label: 'Skor', icon: 'scoreboard' },
  { to: '/app/klasemen', label: 'Klasemen', icon: 'leaderboard' },
]

export default function MobileBottomNav() {
  return (
    <nav aria-label="Navigasi bawah" className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface border-t-2 border-outline grid grid-cols-5">
      {appNavItems.map((i) => (
        <NavLink
          key={i.to}
          to={i.to}
          className={({ isActive }) =>
            `flex flex-col items-center gap-gutter-xs py-gutter-sm font-mono text-label-sm uppercase border-t-2 -mt-[2px] ${isActive ? 'text-on-primary bg-primary border-primary' : 'text-on-surface-variant border-transparent'}`
          }
        >
          <Icon name={i.icon} className="text-title-md" />
          {i.label}
        </NavLink>
      ))}
    </nav>
  )
}