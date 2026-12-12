import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import GorKpiStrip from '../../components/gor/GorKpiStrip'
import PlatformTrendChart from '../../components/admin/PlatformTrendChart'
import TopVenuesTable from '../../components/admin/TopVenuesTable'
import PartnerRequestQueue from '../../components/admin/PartnerRequestQueue'
import VenueManagementTable from '../../components/admin/VenueManagementTable'
import UserManagementTable from '../../components/admin/UserManagementTable'
import ModerationQueue from '../../components/admin/ModerationQueue'
import CommissionSettingsForm from '../../components/admin/CommissionSettingsForm'
import AuditLogList from '../../components/admin/AuditLogList'
import Button from '../../components/ui/Button'
import { useAdminStore } from '../../store/useAdminStore'
import { getGmvSeries, getPlatformStats } from '../../services/adminService'
import { formatRupiah } from '../../utils/format'

const TITLES = { ringkasan: 'RINGKASAN PLATFORM', mitra: 'MITRA GOR', pengguna: 'PENGGUNA', moderasi: 'MODERASI KONTEN', komisi: 'KOMISI & PENGATURAN', audit: 'LOG AKTIVITAS' }

export default function AdminDashboardPage() {
  const [params] = useSearchParams()
  const tab = TITLES[params.get('tab')] ? params.get('tab') : 'ringkasan'
  const admin = useAdminStore()
  const [series, setSeries] = useState([])
  const [query, setQuery] = useState('')
  const [role, setRole] = useState('')

  useEffect(() => {
    let off = false
    getGmvSeries().then((s) => { if (!off) setSeries(s) })
    return () => { off = true }
  }, [])

  const stats = useMemo(() => getPlatformStats(admin), [admin])
  const users = useMemo(() => admin.users.filter((u) => (!role || u.role === role) && (!query || `${u.name} ${u.phone}`.toLowerCase().includes(query.toLowerCase()))), [admin.users, role, query])

  const kpis = [
    { label: 'GMV Bulan Ini', value: formatRupiah(stats.gmv), sub: `${stats.bookings} BOOKING`, tone: 'lime' },
    { label: 'Pendapatan Platform', value: formatRupiah(stats.revenue), sub: `KOMISI ${admin.settings.commissionRate}%` },
    { label: 'GOR Aktif', value: String(stats.activeVenues), sub: `${stats.pendingPartners} PENGAJUAN BARU` },
    { label: 'Pengguna', value: String(stats.players + stats.gorStaff), sub: `${stats.players} PEMAIN • ${stats.blocked} DIBLOKIR` },
  ]

  return (
    <div className="flex flex-col gap-gutter-xl">
      <header className="flex flex-wrap items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-md text-primary uppercase">[ SUPER ADMIN ]</span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface">{TITLES[tab]}</h1>
        </div>
        {tab === 'ringkasan' && <Button variant="secondary" onClick={admin.resetAdminDemo}>RESET DATA DEMO</Button>}
      </header>

      {tab === 'ringkasan' && (
        <>
          <GorKpiStrip items={kpis} />
          {(stats.pendingPartners > 0 || stats.openReports > 0) && (
            <div className="flex flex-wrap gap-gutter-sm">
              {stats.pendingPartners > 0 && <Button to="/admin?tab=mitra">{stats.pendingPartners} PENGAJUAN MITRA MENUNGGU →</Button>}
              {stats.openReports > 0 && <Button to="/admin?tab=moderasi" variant="danger">{stats.openReports} LAPORAN BARU →</Button>}
            </div>
          )}
          <div className="grid grid-cols-1 xl:grid-cols-[3fr_2fr] gap-gutter-lg items-start">
            <PlatformTrendChart series={series} />
            <TopVenuesTable venues={admin.venues} rateOf={stats.rateOf} />
          </div>
        </>
      )}

      {tab === 'mitra' && (
        <>
          <PartnerRequestQueue requests={admin.partnerRequests} onDecide={admin.decidePartner} />
          <VenueManagementTable venues={admin.venues} rateOf={stats.rateOf} onPatch={admin.patchVenue} />
        </>
      )}
      {tab === 'pengguna' && <UserManagementTable users={users} query={query} onQuery={setQuery} role={role} onRole={setRole} onStatus={admin.setUserStatus} />}
      {tab === 'moderasi' && <ModerationQueue reports={admin.reports} onResolve={admin.resolveReport} />}
      {tab === 'komisi' && <CommissionSettingsForm key={JSON.stringify(admin.settings)} settings={admin.settings} gmv={stats.gmv} onSave={admin.saveSettings} />}
      {tab === 'audit' && <AuditLogList log={admin.audit} />}
    </div>
  )
}