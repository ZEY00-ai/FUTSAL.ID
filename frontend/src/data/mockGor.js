import { addDays, toISODate } from '../utils/format'

export const GOR_VENUE_ID = 'v-arena-padang'

export const PLAYER_NAMES = [
  'Raka Pratama', 'Dimas Saputra', 'Fajar Nugroho', 'Bagas Kencana', 'Ilham Maulana',
  'Bima Sakti', 'Andi Wijaya', 'Reza Pahlevi', 'Taufik Hidayat', 'Yoga Pratama',
  'Rizky Hakim', 'Dedi Kurnia',
]

export const hashStr = (str) => {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) }
  return Math.abs(h)
}

// day: 0=Minggu ... 6=Sabtu
export const DAY_LABEL = ['MINGGU', 'SENIN', 'SELASA', 'RABU', 'KAMIS', 'JUMAT', 'SABTU']

export const mockMembers = [
  { id: 'mb1', name: 'KOMUNITAS ALUMNI SMA 1', phone: '6281277770001', courtName: 'LAPANGAN 1', day: 2, start: 19, end: 21, monthlyFee: 1280000, status: 'lunas', dueDate: '2026-12-28' },
  { id: 'mb2', name: 'TIM KANTOR BANK NAGARI', phone: '6281277770002', courtName: 'LAPANGAN 2', day: 4, start: 20, end: 22, monthlyFee: 1520000, status: 'jatuh_tempo', dueDate: '2026-12-08' },
  { id: 'mb3', name: 'FUN FUTSAL MINGGU', phone: '6281277770003', courtName: 'LAPANGAN 1', day: 0, start: 8, end: 10, monthlyFee: 1920000, status: 'lunas', dueDate: '2026-12-30' },
  { id: 'mb4', name: 'MABAR KAMIS MALAM', phone: '6281234567890', courtName: 'LAPANGAN 2', day: 4, start: 19, end: 20, monthlyFee: 800000, status: 'jatuh_tempo', dueDate: '2026-12-10' },
  { id: 'mb5', name: 'ANAK FK UNAND', phone: '6281277770005', courtName: 'LAPANGAN 3', day: 6, start: 16, end: 18, monthlyFee: 1600000, status: 'lunas', dueDate: '2026-12-26' },
]

// Transaksi 7 hari terakhir (deterministik) untuk laporan keuangan
export const buildTransactions = () => {
  const today = toISODate()
  const txs = []
  for (let back = 6; back >= 0; back--) {
    const date = addDays(today, -back)
    const n = 5 + (hashStr(date) % 4)
    for (let i = 0; i < n; i++) {
      const h = hashStr(`${date}|${i}`)
      const kind = h % 10
      const base = [120000, 200000, 170000, 240000][h % 4]
      if (kind < 5) txs.push({ id: `${date}-${i}`, date, type: 'DP ONLINE', desc: `DP ${PLAYER_NAMES[h % PLAYER_NAMES.length]}`, amount: base / 2, method: 'QRIS' })
      else if (kind < 8) txs.push({ id: `${date}-${i}`, date, type: 'KASIR', desc: `Pelunasan ${PLAYER_NAMES[h % PLAYER_NAMES.length]}`, amount: base / 2, method: h % 2 ? 'TUNAI' : 'QRIS' })
      else txs.push({ id: `${date}-${i}`, date, type: 'KASIR', desc: `Walk-in ${PLAYER_NAMES[(h >> 3) % PLAYER_NAMES.length]}`, amount: base, method: 'TUNAI' })
    }
    if (back % 3 === 0) txs.push({ id: `${date}-member`, date, type: 'MEMBER', desc: 'Iuran member rutin', amount: 1280000, method: 'TRANSFER' })
  }
  return txs
}