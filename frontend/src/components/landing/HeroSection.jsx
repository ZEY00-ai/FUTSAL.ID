import Button from '../ui/Button'
import HeroSlotPreview from './HeroSlotPreview'
import HeroPlayerCardPreview from './HeroPlayerCardPreview'

const trust = ['• KUNCI SLOT 10 MENIT', '• MABAR ZERO-LOGIN', '• LIVE SCOREBOARD HP']

export default function HeroSection() {
  return (
    <section className="border-b-2 border-outline">
      <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-xl lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <span className="font-mono text-label-md text-primary uppercase tracking-wider">[ PORTAL EKOSISTEM FUTSAL TERPADU ]</span>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl uppercase text-on-surface text-balance">
            SATU PINTU EKOSISTEM FUTSAL. DARI BOOKING GOR SAMPAI KLASEMEN.
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl text-pretty">
            Kunci slot lapangan anti-double booking, atur patungan mabar via link WhatsApp tanpa login, cari lawan
            sparring selevel, dan catat statistik langsung dari pinggir lapangan.
          </p>
          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <Button to="/auth" size="lg">MASUK / DAFTAR PEMAIN</Button>
            <Button to="/mitra-gor" variant="secondary" size="lg">DAFTARKAN GOR ANDA</Button>
          </div>
          <div className="pt-gutter-sm border-t-2 border-outline flex flex-wrap items-center gap-x-gutter-md gap-y-gutter-xs">
            {trust.map((t, i) => (
              <span key={t} className="flex items-center gap-gutter-md">
                <span className="font-mono text-label-md text-on-surface-variant uppercase">{t}</span>
                {i < trust.length - 1 && <span className="font-mono text-label-md text-outline hidden sm:inline" aria-hidden="true">|</span>}
              </span>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <HeroSlotPreview />
          <HeroPlayerCardPreview />
        </div>
      </div>
    </section>
  )
}