import { delay } from './_delay'
import { mockVenues, generateSlots } from '../data/mockVenues'
import { useAdminStore } from '../store/useAdminStore'

// Nanti ganti dengan: axios.get('/api/venues', { params })
export const getVenues = ({ city, floor } = {}) => {
  let list = mockVenues
  if (city) list = list.filter((v) => v.city === city)
  if (floor) list = list.filter((v) => v.courts.some((c) => c.floor === floor))
  return delay(list)
}

// Nanti ganti dengan: axios.get(`/api/venues/${id}/slots`, { params: { date } })
export const getSlots = (venueId, dateISO) => {
  const venue = mockVenues.find((v) => v.id === venueId)
  if (!venue) return delay([])
  return delay(venue.courts.map((court) => ({ court, slots: generateSlots(venue, court, dateISO) })))
}

// Nanti: POST /api/slots/lock → Redis lock TTL 10 menit
export const lockSlot = (slot) => delay({ ok: true, expiresAt: Date.now() + 10 * 60 * 1000, slot }, 150)

export const confirmBooking = ({ slot, venue, court, user, dpPercent = 50 }) => {
  const dp = Math.round((slot.price * dpPercent) / 100)
  const code = 'LPG-' + Math.random().toString(36).slice(2, 8).toUpperCase()
  return delay({
    code,
    qrValue: `lapang.id/checkin/${code}`,
    venueName: venue.name,
    venueId: venue.id,
    courtName: court.name,
    floor: court.floor,
    dateISO: slot.dateISO,
    start: slot.start,
    end: slot.end,
    total: slot.price,
    dp,
    remaining: slot.price - dp,
    playerName: user?.name || 'Pemain',
    status: 'DP_LUNAS',
    createdAt: Date.now(),
  })
}

// Nanti: POST /api/partnerships (masuk antrean persetujuan Super Admin)
export const submitPartnership = (payload) => {
  const ticket = 'MITRA-' + Math.random().toString(36).slice(2, 7).toUpperCase()
  useAdminStore.getState().addPartnerRequest(payload, ticket)
  return delay({ ok: true, ticket, payload }, 600)
}