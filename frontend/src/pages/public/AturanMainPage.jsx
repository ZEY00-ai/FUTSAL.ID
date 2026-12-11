import RuleCardItem from '../../components/public/RuleCardItem'
import Button from '../../components/ui/Button'

const rules = [
  {
    number: '01', eyebrow: '[ RESERVASI LAPANGAN ]', title: 'KUNCI SLOT 10 MENIT & KEBIJAKAN DP', badge: 'BATAS KUNCI 10:00',
    rules: [
      'Batas waktu pembayaran DP adalah 10 menit sejak slot dipilih; melewati batas tersebut kunci dilepas otomatis.',
      'Tunjukkan E-Tiket QR Code kepada petugas kasir GOR saat tiba untuk verifikasi kehadiran dan pelunasan.',
      'Perubahan jadwal mengikuti kebijakan masing-masing GOR mitra maksimal H-1 sebelum jam main.',
    ],
  },
  {
    number: '02', eyebrow: '[ KOMUNITAS ZERO-LOGIN ]', title: 'OPEN MABAR, PATUNGAN & AUTO-WAITING LIST',
    rules: [
      'Peserta yang sudah masuk kuota wajib mengunggah bukti transfer patungan sesuai tenggat dari Host.',
      'Jika kuota penuh, pendaftar berikutnya masuk daftar tunggu otomatis dan naik peringkat apabila ada peserta batal.',
      'Pembagian tim menggunakan sistem Balanced Team Shuffle berdasarkan kuota kiper dan bobot skill.',
    ],
  },
  {
    number: '03', eyebrow: '[ INTEGRITAS STATISTIK ]', title: 'VERIFIKASI SKOR & KLASEMEN MUSIMAN',
    rules: [
      'Hasil pertandingan sparring wajib diverifikasi oleh kedua kapten tim atau admin GOR sebelum masuk klasemen resmi.',
      'Statistik sesi mabar tanpa login tersimpan berdasarkan nomor WhatsApp dan otomatis tergabung saat pemain mendaftar akun.',
      'Klasemen Top Scorer, Golden Glove, dan Top Playmaker direset setiap akhir musim dengan arsip Hall of Fame.',
    ],
  },
]

export default function AturanMainPage() {
  return (
    <>
      <section className="border-b-2 border-outline">
        <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-xl lg:py-section flex flex-col gap-gutter-lg">
          <span className="font-mono text-label-md text-primary uppercase">[ REGULASI & STANDAR EKOSISTEM ]</span>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl uppercase text-on-surface text-balance max-w-5xl">ATURAN MAIN TRANSPARAN UNTUK KOMUNITAS & GOR.</h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl">
            Standar operasional yang menjaga kepastian jadwal lapangan, keadilan patungan mabar, dan validitas klasemen musiman.
          </p>
        </div>
      </section>
      <section className="border-b-2 border-outline">
        <div className="max-w-[960px] mx-auto px-gutter-lg py-section flex flex-col gap-gutter-xl">
          {rules.map((r) => <RuleCardItem key={r.number} {...r} />)}
        </div>
      </section>
      <section className="bg-primary text-on-primary">
        <div className="max-w-7xl mx-auto px-gutter-lg py-section flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-primary">SIAP BERMAIN SESUAI ATURAN?</h2>
          <Button to="/auth" variant="dark" size="lg" className="shrink-0">MASUK KE PORTAL SEKARANG</Button>
        </div>
      </section>
    </>
  )
}