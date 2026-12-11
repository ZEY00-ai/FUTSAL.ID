import Card from '../../components/ui/Card'
import SettlementPreviewCard from '../../components/public/SettlementPreviewCard'
import GorPartnershipForm from '../../components/public/GorPartnershipForm'

const features = [
  { n: '01', t: 'TARIF DINAMIS OTOMATIS', d: 'Atur harga berbeda untuk jam reguler siang, prime time malam, dan akhir pekan di setiap jenis lantai (Vinyl, Sintetis, Interlock).' },
  { n: '02', t: 'MEMBER RUTIN & KASIR WALK-IN', d: 'Kunci jadwal tetap mingguan agar tidak terjual online, serta input cepat pelanggan yang datang langsung ke meja kasir.' },
  { n: '03', t: 'SCAN QR CHECK-IN & PELUNASAN', d: 'Pindai E-Tiket QR penyewa saat tiba di GOR dan catat pelunasan sisa biaya lapangan dalam satu layar.' },
]

export default function MitraGorPage() {
  return (
    <>
      <section className="border-b-2 border-outline">
        <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-xl lg:py-section flex flex-col gap-gutter-lg">
          <span className="font-mono text-label-md text-primary uppercase">[ SOLUSI OPERASIONAL PENGELOLA GOR ]</span>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl uppercase text-on-surface text-balance max-w-5xl">
            KELOLA JADWAL MULTI-LAPANGAN TANPA BENTROK & TANPA BUKU CATATAN.
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl">
            Sinkronkan reservasi DP online, jadwal member rutin mingguan, dan pemesanan walk-in kasir dalam satu kalender real-time.
          </p>
        </div>
      </section>

      <section className="border-b-2 border-outline">
        <div className="max-w-7xl mx-auto px-gutter-lg py-section grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {features.map((f) => (
            <Card key={f.n} variant="elevated" padding="lg" className="flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-lg text-primary tabular-nums">{f.n}</span>
              <h2 className="font-headline text-headline-sm uppercase text-on-surface">{f.t}</h2>
              <p className="font-body text-body-md text-on-surface-variant">{f.d}</p>
            </Card>
          ))}
        </div>
      </section>

      <section id="pengajuan" className="scroll-mt-20">
        <div className="max-w-7xl mx-auto px-gutter-lg py-section grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-start">
          <SettlementPreviewCard />
          <GorPartnershipForm />
        </div>
      </section>
    </>
  )
}