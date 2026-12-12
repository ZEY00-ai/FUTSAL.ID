import { GMV_SERIES } from '../data/mockAdmin'
import { delay } from './_delay'
import { pad2 } from '../utils/format'

const BULAN = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES']

// Nanti: GET /api/admin/stats
export const getPlatformStats = ({ venues, users, partnerRequests, reports, settings }) => {
  const activeVenues = venues.filter((v) => v.active)
  const rateOf = (v) => (v.commissionOverride ?? settings.commissionRate)
  const gmv = activeVenues.reduce((a, v) => a + v.monthlyGmv, 0)
  const revenue = Math.round(activeVenues.reduce((a, v) => a + (v.monthlyGmv * rateOf(v)) / 100, 0))
  return {
    gmv, revenue, rateOf,
    activeVenues: activeVenues.length,
    pendingPartners: partnerRequests.filter((r) => r.status === 'pending').length,
    players: users.filter((u) => u.role === 'player').length,
    gorStaff: users.filter((u) => u.role !== 'player').length,
    blocked: users.filter((u) => u.status === 'diblokir').length,
    openReports: reports.filter((r) => r.status === 'open').length,
    bookings: activeVenues.reduce((a, v) => a + v.monthlyBookings, 0),
  }
}

export const getGmvSeries = () => {
  const now = new Date()
  return delay(GMV_SERIES.map((value, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (GMV_SERIES.length - 1 - i), 1)
    return { label: `${BULAN[d.getMonth()]} ${pad2(d.getFullYear() % 100)}`, value }
  }), 150)
}