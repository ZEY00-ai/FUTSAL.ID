import CreatorProfileCard from '../../components/public/CreatorProfileCard'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'

const pillars = [
  { n: '01', t: 'ANTI-DOUBLE BOOKING ENGINE', d: 'Penguncian slot 10 menit berlapis untuk mencegah bentrok jadwal di detik yang sama.' },
  { n: '02', t: 'ZERO-LOGIN FRICTION', d: 'Akses tautan mabar cepat dari grup WhatsApp tanpa memaksa peserta membuat akun.' },
  { n: '03', t: 'PITCHSIDE FIRST UI', d: 'Antarmuka kontras tinggi yang ringan dibuka di ponsel dengan sinyal terbatas di dalam GOR.' },
]

const socials = ['GITHUB', 'LINKEDIN', 'INSTAGRAM', 'WHATSAPP']

export default function PembuatPage() {
  return (
    <>
      <section className="border-b-2 border-outline">
        <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-xl lg:py-section grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-start">
          <CreatorProfileCard />
          <div className="flex flex-col gap-gutter-lg">
            <span className="font-mono text-label-md text-primary uppercase">[ KENAPA LAPANG.ID DIBANGUN ]</span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface text-balance">LAHIR DARI MASALAH NYATA DI PINGGIR LAPANGAN.</h2>
            <div className="flex flex-col gap-gutter-md font-body text-body-lg text-on-surface-variant">
              <p>Hampir setiap jadwal mabar mingguan selalu dimulai dengan drama yang sama: rekap transfer patungan yang tenggelam di grup WhatsApp, pembagian tim yang berat sebelah karena semua mengaku bisa jadi flank, sampai momen paling menyebalkan ketika dua tim datang di jam yang sama karena jadwal kasir GOR masih dicatat manual.</p>
              <p>LAPANG.ID dibangun untuk menyatukan seluruh alur tersebut dalam satu sistem yang praktis—memberikan kasir GOR mesin anti-bentrok yang akurat, sekaligus memberi pemain dan host mabar alat patungan tanpa login, papan sparring seimbang, dan klasemen statistik langsung dari pinggir lapangan.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b-2 border-outline">
        <div className="max-w-7xl mx-auto px-gutter-lg py-section flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-md text-primary uppercase">[ FONDASI TEKNIS ]</span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface">ARSITEKTUR YANG DIBANGUN UNTUK KECEPATAN</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {pillars.map((p) => (
              <Card key={p.n} variant="elevated" padding="lg" className="flex flex-col gap-gutter-md">
                <span className="font-mono text-mono-lg text-primary tabular-nums">{p.n}</span>
                <h3 className="font-headline text-headline-sm uppercase text-on-surface">{p.t}</h3>
                <p className="font-body text-body-md text-on-surface-variant">{p.d}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="max-w-7xl mx-auto px-gutter-lg py-section flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-xl">
            <span className="font-mono text-label-md text-primary uppercase">[ KOLABORASI & KONTAK ]</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface">TERBUKA UNTUK DISKUSI TEKNIS & KEMITRAAN GOR</h2>
          </div>
          <div className="flex flex-wrap gap-gutter-sm">
            {socials.map((s) => <Button key={s} href={`#${s.toLowerCase()}`} variant="secondary">{s}</Button>)}
          </div>
        </div>
      </section>
    </>
  )
}