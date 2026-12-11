import Card from '../ui/Card'

const steps = [
  { n: '01', t: 'BOOKING ANTI-BENTROK', d: 'Cek slot kosong real-time per jenis lantai (Vinyl, Sintetis, Interlock). Kunci jadwal 10 menit saat bayar DP dan terima E-Tiket QR Check-in.' },
  { n: '02', t: 'OPEN MABAR WA', d: 'Bagikan link pendek ke grup WhatsApp. Peserta daftar posisi tanpa bikin akun, unggah bukti patungan, auto-waiting list, dan acak tim seimbang.' },
  { n: '03', t: 'PAPAN SPARRING', d: 'Posting jadwal tanding berdasarkan kota dan level permainan. Pilih skema patungan 50:50 atau Loser Pays dengan lencana Lapangan Terverifikasi.' },
  { n: '04', t: 'LIVE STAT & KLASEMEN', d: 'Input cepat +1 Gol, Assist, dan Save dari browser HP di pinggir lapangan. Klasemen Top Scorer & Golden Glove terupdate otomatis.' },
]

export default function EcosystemFlowGrid() {
  return (
    <section id="ekosistem" className="border-b-2 border-outline scroll-mt-20">
      <div className="max-w-7xl mx-auto px-gutter-lg py-section flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-md text-primary uppercase">[ ALUR TERINTEGRASI ]</span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface text-balance">ALUR EKOSISTEM YANG SALING TERHUBUNG</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {steps.map((s) => (
            <Card key={s.n} variant="elevated" padding="lg" className="h-full flex flex-col justify-between gap-gutter-md">
              <header className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-lg text-primary tabular-nums">{s.n}</span>
                <h3 className="font-headline text-headline-sm uppercase text-on-surface">{s.t}</h3>
              </header>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">{s.d}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}