import { mockVenues } from './mockVenues'
import { addDays, toISODate } from '../utils/format'

const ago = (n) => addDays(toISODate(), -n)

export const DEFAULT_SETTINGS = { commissionRate: 5, dpPercent: 50, lockMinutes: 10 }

export const seedPartnerRequests = () => [
  { id: 'pr1', ticket: 'MITRA-8K2QD', venueName: 'SENAYAN FUTSAL HOUSE', ownerName: 'Budi Hartono', phone: '6281399990001', city: 'Jakarta Selatan', address: 'Jl. Asia Afrika No. 10, Tanah Abang', courts: 4, floors: ['Vinyl', 'Interlock'], date: ago(1), status: 'pending' },
  { id: 'pr2', ticket: 'MITRA-3FW7A', venueName: 'BUKITTINGGI ARENA', ownerName: 'Rina Marlina', phone: '6281399990002', city: 'Kota Padang', address: 'Jl. Sudirman No. 21, Padang Barat', courts: 2, floors: ['Sintetis'], date: ago(2), status: 'pending' },
  { id: 'pr3', ticket: 'MITRA-Z91LM', venueName: 'MEDAN SPORT CLUB', ownerName: 'Hasan Lubis', phone: '6281399990003', city: 'Kota Medan', address: 'Jl. Gatot Subroto No. 5, Medan Petisah', courts: 3, floors: ['Vinyl'], date: ago(3), status: 'pending' },
  { id: 'pr4', ticket: 'MITRA-P4T2X', venueName: 'LAPANGAN BAYANGAN', ownerName: 'Tidak Dikenal', phone: '6281300000000', city: 'Kota Bandung', address: 'Jl. Tidak Jelas', courts: 1, floors: ['Interlock'], date: ago(6), status: 'rejected' },
]

const GMV = [38400000, 22100000, 41800000, 11200000, 19600000]
const BOOK = [212, 148, 196, 61, 84]
export const seedVenues = () =>
  mockVenues.map((v, i) => ({
    id: v.id, name: v.name, city: v.city, courts: v.courts.length, verified: v.verified, active: true,
    monthlyBookings: BOOK[i] || 40, monthlyGmv: GMV[i] || 10000000, commissionOverride: null,
  }))

export const GMV_SERIES = [71000000, 84500000, 96200000, 108400000, 121700000, 133100000]

export const seedUsers = () => [
  { id: 'u-raka', name: 'Raka Pratama', phone: '6281234567890', role: 'player', city: 'Kota Padang', status: 'aktif', joined: ago(240), matches: 22 },
  { id: 'u-dimas', name: 'Dimas Saputra', phone: '6281211110002', role: 'player', city: 'Kota Padang', status: 'aktif', joined: ago(200), matches: 20 },
  { id: 'u-fajar', name: 'Fajar Nugroho', phone: '6281211110003', role: 'player', city: 'Kota Padang', status: 'aktif', joined: ago(190), matches: 21 },
  { id: 'u-bima', name: 'Bima Sakti', phone: '6281211110004', role: 'player', city: 'Kota Padang', status: 'aktif', joined: ago(160), matches: 19 },
  { id: 'u-ilham', name: 'Ilham Maulana', phone: '6281211110005', role: 'player', city: 'Kota Padang', status: 'aktif', joined: ago(120), matches: 16 },
  { id: 'u-rizky', name: 'Rizky Hakim', phone: '6281211110011', role: 'player', city: 'Jakarta Selatan', status: 'aktif', joined: ago(90), matches: 9 },
  { id: 'u-dedi', name: 'Dedi Kurnia', phone: '6281211110012', role: 'player', city: 'Kota Bandung', status: 'diblokir', joined: ago(75), matches: 3 },
  { id: 'u-owner', name: 'Hendra Saputra', phone: '6281388880001', role: 'gor_owner', city: 'Kota Padang', status: 'aktif', joined: ago(300), matches: 0 },
  { id: 'u-owner2', name: 'Maya Anggraini', phone: '6281388880003', role: 'gor_owner', city: 'Jakarta Selatan', status: 'aktif', joined: ago(210), matches: 0 },
  { id: 'u-kasir', name: 'Sari Kasir', phone: '6281388880002', role: 'gor_cashier', city: 'Kota Padang', status: 'aktif', joined: ago(280), matches: 0 },
  { id: 'u-kasir2', name: 'Joko Kasir', phone: '6281388880004', role: 'gor_cashier', city: 'Jakarta Selatan', status: 'aktif', joined: ago(150), matches: 0 },
]

export const seedReports = () => [
  { id: 'rp1', type: 'MABAR', targetKey: 'kamis-malam', title: 'MABAR KAMIS MALAM', reason: 'Biaya patungan dinilai tidak wajar oleh peserta.', reporter: 'Peserta anonim', date: ago(1), status: 'open' },
  { id: 'rp2', type: 'SPARRING', targetKey: 'sp-x1', title: 'TIM BAYANGAN FC • JADWAL 20:00', reason: 'Tim tidak pernah datang pada jadwal yang sudah disepakati.', reporter: 'Kapten GARUDA MUDA FC', date: ago(2), status: 'open' },
  { id: 'rp3', type: 'MABAR', targetKey: 'minggu-pagi', title: 'FUN FUTSAL MINGGU', reason: 'Nomor rekening diduga berbeda dari host sebelumnya.', reporter: 'Peserta anonim', date: ago(4), status: 'open' },
  { id: 'rp4', type: 'SPARRING', targetKey: 'sp-x2', title: 'ANAK KOMPLEK FC • JADWAL 19:00', reason: 'Label lapangan terverifikasi tidak sesuai.', reporter: 'Pengguna terdaftar', date: ago(7), status: 'dismissed' },
]

export const seedAudit = () => [
  { id: 'a3', at: Date.now() - 86400000 * 3, actor: 'Super Admin', action: 'Menyetujui mitra DAGO ARENA FUTSAL' },
  { id: 'a2', at: Date.now() - 86400000 * 5, actor: 'Super Admin', action: 'Mengubah komisi platform menjadi 5%' },
  { id: 'a1', at: Date.now() - 86400000 * 9, actor: 'Super Admin', action: 'Memblokir akun Dedi Kurnia (laporan no-show berulang)' },
]