import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import PublicLayout from './layouts/public/PublicLayout'
import UserAppLayout from './layouts/app/UserAppLayout'
import GorAdminLayout from './layouts/gor/GorAdminLayout'
import LandingPage from './pages/public/LandingPage'
import MitraGorPage from './pages/public/MitraGorPage'
import AuthPage from './pages/public/AuthPage'
import AturanMainPage from './pages/public/AturanMainPage'
import PembuatPage from './pages/public/PembuatPage'
import PublicMabarPage from './pages/mabar/PublicMabarPage'
import BookingPage from './pages/app/BookingPage'
import ArenaMabarPage from './pages/app/ArenaMabarPage'
import SparringPage from './pages/app/SparringPage'
import LiveScoreboardPage from './pages/app/LiveScoreboardPage'
import KlasemenProfilPage from './pages/app/KlasemenProfilPage'
import GorDashboardPage from './pages/gor/GorDashboardPage'
import AdminLayout from './layouts/admin/AdminLayout'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import { useAuthStore, ROLES, roleHome } from './store/useAuthStore'

// Pelindung rute: wajib login & sesuai peran
function RequireRole({ roles }) {
  const user = useAuthStore((s) => s.user)
  const location = useLocation()
  if (!user) return <Navigate to={`/auth?mode=masuk&redirect=${encodeURIComponent(location.pathname)}`} replace />
  if (!roles.includes(user.role)) return <Navigate to={roleHome(user.role)} replace />
  return <Outlet />
}

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/mitra-gor" element={<MitraGorPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/aturan-main" element={<AturanMainPage />} />
        <Route path="/pembuat" element={<PembuatPage />} />
      </Route>

      {/* Open Mabar zero-login (tanpa layout & tanpa login) */}
      <Route path="/m/:shortCode" element={<PublicMabarPage />} />

      <Route element={<RequireRole roles={[ROLES.PLAYER]} />}>
        <Route path="/app" element={<UserAppLayout />}>
          <Route index element={<Navigate to="booking" replace />} />
          <Route path="booking" element={<BookingPage />} />
          <Route path="arena-mabar" element={<ArenaMabarPage />} />
          <Route path="sparring" element={<SparringPage />} />
          <Route path="live-scoreboard" element={<LiveScoreboardPage />} />
          <Route path="klasemen" element={<KlasemenProfilPage />} />
        </Route>
      </Route>

      <Route element={<RequireRole roles={[ROLES.OWNER, ROLES.CASHIER]} />}>
        <Route path="/gor" element={<GorAdminLayout />}>
          <Route index element={<GorDashboardPage />} />
        </Route>
      </Route>

      <Route element={<RequireRole roles={[ROLES.SUPER_ADMIN]} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}