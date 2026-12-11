import { Link } from 'react-router-dom'
import Card from '../ui/Card'
import Icon from '../ui/Icon'

const panels = [
  {
    key: 'player', variant: 'lime', accent: 'text-primary', eyebrow: 'UNTUK PEMAIN, HOST & KAPTEN TIM',
    title: 'KENDALI PENUH DI DALAM & LUAR LAPANGAN',
    items: [
      'Balanced Team Shuffle otomatis berdasarkan posisi kiper & bobot skill',
      'Klaim riwayat statistik mabar lama cukup dengan nomor WhatsApp',
      'Shareable Player Card siap unduh untuk WhatsApp & Instagram Story',
    ],
    cta: 'BUAT AKUN PEMAIN →', to: '/auth', ctaCls: 'text-primary hover:underline',
  },
  {
    key: 'owner', variant: 'white', accent: 'text-on-surface', eyebrow: 'UNTUK PEMILIK & KASIR GOR',
    title: 'OPERASIONAL GOR TANPA JADWAL BENTROK',
    items: [
      'Tarif dinamis otomatis untuk jam reguler siang, malam, dan akhir pekan',
      'Blokir jadwal member rutin mingguan & input cepat kasir walk-in',
      'Pemindai QR Code E-Tiket di meja kasir untuk pelunasan cepat',
    ],
    cta: 'AJUKAN MITRA GOR →', to: '/mitra-gor', ctaCls: 'text-on-surface hover:text-primary hover:underline',
  },
]

export default function DualRoleSplit() {
  return (
    <section id="mitra-gor" className="border-b-2 border-outline scroll-mt-20">
      <div className="max-w-7xl mx-auto px-gutter-lg py-section grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
        {panels.map((p) => (
          <Card key={p.key} variant={p.variant} padding="xl" className="h-full flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-lg">
              <header className="flex flex-col gap-gutter-sm">
                <span className={`font-mono text-label-md uppercase ${p.accent}`}>{p.eyebrow}</span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface text-balance">{p.title}</h2>
              </header>
              <ul className="flex flex-col gap-gutter-md">
                {p.items.map((it, i) => (
                  <li key={it} className={`flex items-start gap-gutter-sm ${i < p.items.length - 1 ? 'pb-gutter-md border-b border-outline' : ''}`}>
                    <Icon name="check_box" className={`${p.accent} text-title-md shrink-0`} />
                    <span className="font-body text-body-md text-on-surface">{it}</span>
                  </li>
                ))}
              </ul>
            </div>
            <footer className="pt-gutter-md border-t-2 border-outline">
              <Link to={p.to} className={`font-mono text-label-lg uppercase ${p.ctaCls}`}>{p.cta}</Link>
            </footer>
          </Card>
        ))}
      </div>
    </section>
  )
}