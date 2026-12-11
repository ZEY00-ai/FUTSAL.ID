import { addDays, isWeekend, toISODate } from '../utils/format'

export const CITIES = [
  'Kota Padang',
  'Jakarta Selatan',
  'Kota Bandung',
  'Kota Surabaya',
  'Kota Medan',
  'Kota Pekanbaru',
]

export const FLOOR_TYPES = ['Vinyl', 'Sintetis', 'Interlock']

export const OPEN_HOUR = 8
export const CLOSE_HOUR = 23 // slot terakhir 22:00 - 23:00

export const mockVenues = [
  {
    id: 'v-arena-padang',
    name: 'GOR ARENA',
    city: 'Kota Padang',
    address: 'Jl. Khatib Sulaiman No. 45, Padang Utara',
    verified: true,
    courts: [
      { id: 'c-arena-1', name: 'LAPANGAN 1', floor: 'Vinyl', rates: { siang: 120000, malam: 200000, akhirPekan: 240000 } },
      { id: 'c-arena-2', name: 'LAPANGAN 2', floor: 'Vinyl', rates: { siang: 120000, malam: 200000, akhirPekan: 240000 } },
      { id: 'c-arena-3', name: 'LAPANGAN 3', floor: 'Sintetis', rates: { siang: 100000, malam: 170000, akhirPekan: 200000 } },
    ],
  },
  {
    id: 'v-garuda-padang',
    name: 'GARUDA FUTSAL CENTER',
    city: 'Kota Padang',
    address: 'Jl. Andalas Raya No. 12, Padang Timur',
    verified: true,
    courts: [
      { id: 'c-garuda-1', name: 'LAPANGAN A', floor: 'Interlock', rates: { siang: 90000, malam: 150000, akhirPekan: 180000 } },
      { id: 'c-garuda-2', name: 'LAPANGAN B', floor: 'Sintetis', rates: { siang: 100000, malam: 160000, akhirPekan: 190000 } },
    ],
  },
  {
    id: 'v-kemang-jaksel',
    name: 'KEMANG SPORT HALL',
    city: 'Jakarta Selatan',
    address: 'Jl. Kemang Raya No. 88, Mampang Prapatan',
    verified: true,
    courts: [
      { id: 'c-kemang-1', name: 'COURT 1', floor: 'Vinyl', rates: { siang: 250000, malam: 400000, akhirPekan: 450000 } },
      { id: 'c-kemang-2', name: 'COURT 2', floor: 'Vinyl', rates: { siang: 250000, malam: 400000, akhirPekan: 450000 } },
      { id: 'c-kemang-3', name: 'COURT 3', floor: 'Interlock', rates: { siang: 200000, malam: 320000, akhirPekan: 380000 } },
    ],
  },
  {
    id: 'v-dago-bandung',
    name: 'DAGO ARENA FUTSAL',
    city: 'Kota Bandung',
    address: 'Jl. Ir. H. Juanda No. 101, Coblong',
    verified: false,
    courts: [
      { id: 'c-dago-1', name: 'LAPANGAN 1', floor: 'Sintetis', rates: { siang: 130000, malam: 210000, akhirPekan: 240000 } },
      { id: 'c-dago-2', name: 'LAPANGAN 2', floor: 'Interlock', rates: { siang: 110000, malam: 180000, akhirPekan: 210000 } },
    ],
  },
  {
    id: 'v-tunjungan-sby',
    name: 'TUNJUNGAN FUTSAL PARK',
    city: 'Kota Surabaya',
    address: 'Jl. Basuki Rahmat No. 7, Genteng',
    verified: true,
    courts: [
      { id: 'c-tunj-1', name: 'LAPANGAN 1', floor: 'Vinyl', rates: { siang: 150000, malam: 240000, akhirPekan: 280000 } },
      { id: 'c-tunj-2', name: 'LAPANGAN 2', floor: 'Sintetis', rates: { siang: 130000, malam: 210000, akhirPekan: 250000 } },
    ],
  },
]

// ---------- Helper tarif dinamis ----------
export const getRateKey = (hour, dateISO) => {
  if (isWeekend(dateISO)) return 'akhirPekan'
  return hour >= 17 ? 'malam' : 'siang'
}

export const RATE_LABEL = { siang: 'REGULER SIANG', malam: 'PRIME TIME MALAM', akhirPekan: 'AKHIR PEKAN' }

export const getRate = (court, hour, dateISO) => court.rates[getRateKey(hour, dateISO)]

// ---------- Generator slot deterministik (stabil per venue/court/tanggal) ----------
const hash = (str) => {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return Math.abs(h)
}

export const generateSlots = (venue, court, dateISO) => {
  const slots = []
  for (let hour = OPEN_HOUR; hour < CLOSE_HOUR; hour++) {
    const seed = hash(`${court.id}|${dateISO}|${hour}`) % 100
    let status = 'available'
    if (seed < 28) status = 'booked'
    else if (seed < 38) status = 'recurring' // jadwal member rutin
    // Prime time hampir selalu ramai
    if (hour >= 19 && hour <= 21 && seed < 60 && status === 'available') status = 'booked'
    slots.push({
      id: `${court.id}|${dateISO}|${hour}`,
      venueId: venue.id,
      courtId: court.id,
      dateISO,
      hour,
      start: hour,
      end: hour + 1,
      status,
      price: getRate(court, hour, dateISO),
      rateKey: getRateKey(hour, dateISO),
    })
  }
  return slots
}

export const getDateOptions = (count = 7) => {
  const today = toISODate()
  return Array.from({ length: count }, (_, i) => addDays(today, i))
}