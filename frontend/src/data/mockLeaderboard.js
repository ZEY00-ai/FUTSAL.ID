export const SCOPES = [
  { id: 'kota', label: '[ KOTA ]' },
  { id: 'gor', label: '[ PER GOR ]' },
  { id: 'grup', label: '[ GRUP MABAR ]' },
]

export const CATEGORIES = [
  { id: 'scorer', label: 'TOP SCORER', unit: 'GOL', field: 'goals' },
  { id: 'glove', label: 'GOLDEN GLOVE', unit: 'SAVE', field: 'saves' },
  { id: 'playmaker', label: 'TOP PLAYMAKER', unit: 'ASSIST', field: 'assists' },
  { id: 'motm', label: 'MOTM', unit: 'MOTM', field: 'motm' },
]

// gor / group dipakai sebagai kunci filter turunan
export const mockPlayers = [
  { id: 'u-raka', name: 'Raka Pratama', position: 'FLANK', city: 'Kota Padang', gor: 'GOR ARENA', group: 'MABAR KAMIS', goals: 18, assists: 11, saves: 0, motm: 4, matches: 22 },
  { id: 'u-dimas', name: 'Dimas Saputra', position: 'KIPER', city: 'Kota Padang', gor: 'GOR ARENA', group: 'MABAR KAMIS', goals: 1, assists: 2, saves: 42, motm: 3, matches: 20 },
  { id: 'u-fajar', name: 'Fajar Nugroho', position: 'PIVOT', city: 'Kota Padang', gor: 'GARUDA FUTSAL CENTER', group: 'MABAR KAMIS', goals: 12, assists: 14, saves: 0, motm: 2, matches: 21 },
  { id: 'u-bima', name: 'Bima Sakti', position: 'FLANK', city: 'Kota Padang', gor: 'GOR ARENA', group: 'FUN FUTSAL MINGGU', goals: 15, assists: 6, saves: 0, motm: 3, matches: 19 },
  { id: 'u-andi', name: 'Andi Wijaya', position: 'KIPER', city: 'Kota Padang', gor: 'GOR ARENA', group: 'FUN FUTSAL MINGGU', goals: 0, assists: 1, saves: 31, motm: 2, matches: 17 },
  { id: 'u-bagas', name: 'Bagas Kencana', position: 'ANCHOR', city: 'Kota Padang', gor: 'GOR ARENA', group: 'MABAR KAMIS', goals: 5, assists: 11, saves: 0, motm: 1, matches: 18 },
  { id: 'u-ilham', name: 'Ilham Maulana', position: 'FLANK', city: 'Kota Padang', gor: 'GARUDA FUTSAL CENTER', group: 'MABAR KAMIS', goals: 12, assists: 5, saves: 0, motm: 2, matches: 16 },
  { id: 'u-reza', name: 'Reza Pahlevi', position: 'KIPER', city: 'Kota Padang', gor: 'GARUDA FUTSAL CENTER', group: 'MABAR KAMIS', goals: 0, assists: 0, saves: 27, motm: 1, matches: 15 },
  { id: 'u-taufik', name: 'Taufik Hidayat', position: 'PIVOT', city: 'Kota Padang', gor: 'GARUDA FUTSAL CENTER', group: 'MABAR KAMIS', goals: 8, assists: 9, saves: 0, motm: 1, matches: 14 },
  { id: 'u-yoga', name: 'Yoga Pratama', position: 'ANCHOR', city: 'Kota Padang', gor: 'GOR ARENA', group: 'FUN FUTSAL MINGGU', goals: 3, assists: 4, saves: 0, motm: 0, matches: 12 },
]

// Statistik mabar lama yang belum diklaim (berdasarkan nomor WhatsApp)
export const mockUnclaimedStats = [
  { phone: '6281234567890', sessionTitle: 'MABAR KAMIS MALAM', goals: 6, assists: 3, saves: 0 },
  { phone: '6281234567890', sessionTitle: 'FUN FUTSAL MINGGU', goals: 4, assists: 2, saves: 0 },
]

export const getRanking = (players, categoryId, scopeId, scopeKey) => {
  const cat = CATEGORIES.find((c) => c.id === categoryId) || CATEGORIES[0]
  let list = [...players]
  if (scopeId === 'gor' && scopeKey) list = list.filter((p) => p.gor === scopeKey)
  if (scopeId === 'grup' && scopeKey) list = list.filter((p) => p.group === scopeKey)
  if (cat.id === 'glove') list = list.filter((p) => p.position === 'KIPER')
  return list
    .filter((p) => p[cat.field] > 0)
    .sort((a, b) => b[cat.field] - a[cat.field])
    .map((p, i) => ({ rank: i + 1, ...p, value: p[cat.field], unit: cat.unit }))
}