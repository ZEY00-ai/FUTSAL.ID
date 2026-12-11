export const formatRupiah = (n) => 'RP ' + Number(n || 0).toLocaleString('id-ID')

export const pad2 = (n) => String(n).padStart(2, '0')

export const formatClock = (totalSeconds) => {
  const s = Math.max(0, Math.floor(totalSeconds))
  return `${pad2(Math.floor(s / 60))}:${pad2(s % 60)}`
}

export const formatHour = (h) => `${pad2(h)}:00`

export const toISODate = (d = new Date()) =>
  `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`

export const addDays = (iso, n) => {
  const d = new Date(iso + 'T00:00:00')
  d.setDate(d.getDate() + n)
  return toISODate(d)
}

const HARI = ['MIN', 'SEN', 'SEL', 'RAB', 'KAM', 'JUM', 'SAB']
const BULAN = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES']

export const formatDateShort = (iso) => {
  const d = new Date(iso + 'T00:00:00')
  return `${HARI[d.getDay()]}, ${pad2(d.getDate())} ${BULAN[d.getMonth()]}`
}

export const isWeekend = (iso) => {
  const day = new Date(iso + 'T00:00:00').getDay()
  return day === 0 || day === 6
}

export const normalizePhone = (raw) => {
  const digits = String(raw || '').replace(/\D/g, '')
  if (digits.startsWith('62')) return digits
  if (digits.startsWith('0')) return '62' + digits.slice(1)
  return '62' + digits
}

export const cx = (...parts) => parts.filter(Boolean).join(' ')