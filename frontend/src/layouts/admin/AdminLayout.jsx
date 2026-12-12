import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import AdminSidebarNav from './AdminSidebarNav'
import Badge from '../../components/ui/Badge'
import Icon from '../../components/ui/Icon'
import { useAuthStore } from '../../store/useAuthStore'

export default function AdminLayout() {
  const [open, setOpen] = useState(false)
  const user = useAuthStore((s) => s.user)
  return (
    <div className="min-h-screen bg-surface lg:grid lg:grid-cols-[270px_1fr]">
      <aside className="hidden lg:block bg-surface-container border-r-2 border-outline p-gutter-lg sticky top-0 h-screen">
        <AdminSidebarNav />
      </aside>
      <div className="flex flex-col min-w-0">
        <header className="sticky top-0 z-40 bg-surface border-b-2 border-outline px-gutter-md lg:px-gutter-lg py-gutter-sm flex items-center justify-between gap-gutter-md">
          <button type="button" className="lg:hidden border-2 border-outline p-gutter-xs" onClick={() => setOpen(true)} aria-label="Buka menu"><Icon name="menu" /></button>
          <span className="font-mono text-label-md text-on-surface-variant uppercase hidden sm:block">SUPER ADMIN LAPANG.ID</span>
          <div className="flex items-center gap-gutter-sm ml-auto">
            <span className="font-body text-body-md text-on-surface">{user?.name}</span>
            <Badge variant="error">SUPER ADMIN</Badge>
          </div>
        </header>
        <main className="p-gutter-md lg:p-gutter-lg"><Outlet /></main>
      </div>
      {open && (
        <div className="lg:hidden fixed inset-0 z-[90] bg-obsidian/90" onClick={() => setOpen(false)}>
          <aside className="w-72 max-w-[85%] h-full bg-surface-container border-r-2 border-primary p-gutter-lg" onClick={(e) => e.stopPropagation()}>
            <AdminSidebarNav onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}
    </div>
  )
}