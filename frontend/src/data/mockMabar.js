// Posisi: KIPER | ANCHOR | FLANK | PIVOT — skill skala 1..5
export const POSITIONS = ['KIPER', 'ANCHOR', 'FLANK', 'PIVOT']

const p = (id, name, phone, position, skill, paid, status = 'confirmed', proof = false) => ({
  id,
  name,
  phone,
  position,
  skill,
  paid,
  proofName: paid || proof ? `bukti-${id}.jpg` : null,
  status,
  joinedAt: Date.now() - Number(id.replace(/\D/g, '')) * 60000,
})

export const mockMabarSessions = [
  {
    shortCode: 'kamis-malam',
    title: 'MABAR KAMIS MALAM',
    hostName: 'Raka Pratama',
    hostPhone: '6281234567890',
    venueName: 'GOR ARENA',
    courtName: 'LAPANGAN 1 (VINYL)',
    city: 'Kota Padang',
    dateISO: '2026-12-10',
    startTime: '20:00',
    endTime: '22:00',
    quota: 10,
    totalCost: 400000,
    pricePerPerson: 40000,
    paymentInfo: { bank: 'BCA', accountNumber: '8830 1234 56', accountName: 'RAKA PRATAMA' },
    teamCount: 2,
    teams: null,
    participants: [
      p('p01', 'Raka Pratama', '6281234567890', 'FLANK', 5, true),
      p('p02', 'Dimas Saputra', '6281211110002', 'KIPER', 4, true),
      p('p03', 'Fajar Nugroho', '6281211110003', 'PIVOT', 4, true),
      p('p04', 'Bagas Kencana', '6281211110004', 'ANCHOR', 3, true),
      p('p05', 'Ilham Maulana', '6281211110005', 'FLANK', 4, false, 'confirmed', true),
      p('p06', 'Reza Pahlevi', '6281211110006', 'KIPER', 3, true),
      p('p07', 'Taufik Hidayat', '6281211110007', 'PIVOT', 3, false),
      p('p08', 'Andi Wijaya', '6281211110008', 'ANCHOR', 4, true),
      p('p09', 'Bima Sakti', '6281211110009', 'FLANK', 5, true),
      p('p10', 'Yoga Pratama', '6281211110010', 'ANCHOR', 2, false),
      p('p11', 'Rizky Ananda', '6281211110011', 'PIVOT', 3, false, 'waiting'),
      p('p12', 'Hafiz Alamsyah', '6281211110012', 'FLANK', 2, false, 'waiting'),
    ],
  },
  {
    shortCode: 'minggu-pagi',
    title: 'FUN FUTSAL MINGGU PAGI',
    hostName: 'Bima Sakti',
    hostPhone: '6281299990001',
    venueName: 'GARUDA FUTSAL CENTER',
    courtName: 'LAPANGAN A (INTERLOCK)',
    city: 'Kota Padang',
    dateISO: '2026-12-13',
    startTime: '08:00',
    endTime: '10:00',
    quota: 12,
    totalCost: 360000,
    pricePerPerson: 30000,
    paymentInfo: { bank: 'BRI', accountNumber: '0021 0100 5566 503', accountName: 'BIMA SAKTI' },
    teamCount: 3,
    teams: null,
    participants: [
      p('p21', 'Bima Sakti', '6281299990001', 'FLANK', 5, true),
      p('p22', 'Aldo Firmansyah', '6281299990002', 'KIPER', 3, true),
      p('p23', 'Nanda Putra', '6281299990003', 'ANCHOR', 3, false),
    ],
  },
]

export const getMockMabar = (shortCode) =>
  mockMabarSessions.find((s) => s.shortCode === shortCode) || null