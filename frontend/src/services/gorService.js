import { delay } from './_delay'
import { mockVenues, generateSlots, OPEN_HOUR, CLOSE_HOUR } from '../data/mockVenues'
import { GOR_VENUE_ID, PLAYER_NAMES, hashStr, mockMembers, buildTransactions } from '../data/mockGor'
import { pad2, toISODate } from '../utils/format'

export const GOR_HOURS = Array.from({ length: CLOSE_HOUR - OPEN_HOUR }, (_, i) => OPEN_HOUR + i)
export const getGorVenue = () => mockVenues.find((v) => v.id === GOR_VENUE_ID)

// Nanti: GET /api/gor/schedule?date=
export const getGorDay = (date) => {
  const venue = getGorVenue()
  const nowHour = new Date().getHours()
  const bookings = []
  venue.courts.forEach((court, ci) => {
    generateSlots(venue, court, date).forEach((s) => {
      if (s.status === 'available') return
      const h = hashStr(`${court.id}|${date}|${s.hour}|n`)
      const past = date === toISODate() && s.hour < nowHour
      if (s.status === 'booked') {
        bookings.push({
          id: s.id, code: `LPG-A${ci + 1}-${pad2(s.hour)}${date.slice(8)}`, courtId: court.id, hour: s.hour, date,
          source: 'ONLINE', name: PLAYER_NAMES[h % PLAYER_NAMES.length], price: s.price, dp: Math.round(s.price / 2),
          settled: past, checkedIn: past,
        })
      } else {
        bookings.push({
          id: s.id, code: `MBR-A${ci + 1}-${pad2(s.hour)}${date.slice(8)}`, courtId: court.id, hour: s.hour, date,
          source: 'MEMBER', name: 'MEMBER RUTIN', price: s.price, dp: s.price, settled: true, checkedIn: past,
        })
      }
    })
  })
  return delay({ courts: venue.courts, bookings }, 200)
}

// Nanti: GET /api/gor/members
export const getMembers = () => delay(mockMembers.map((m) => ({ ...m })), 150)
// Nanti: GET /api/gor/transactions?from=&to=
export const getTransactions = () => delay(buildTransactions(), 150)
// Nanti: PUT /api/gor/courts/:id/rates
export const saveRates = (rates) => delay({ ok: true, rates }, 500)