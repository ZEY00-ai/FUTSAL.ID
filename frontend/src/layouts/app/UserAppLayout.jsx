import { Outlet } from 'react-router-dom'
import AppTopBar from './AppTopBar'
import MobileBottomNav from './MobileBottomNav'

export default function UserAppLayout() {
  return (
    <div className="min-h-screen bg-surface">
      <AppTopBar />
      <main className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-gutter-lg pb-28 md:pb-gutter-xl">
        <Outlet />
      </main>
      <MobileBottomNav />
    </div>
  )
}