import Card from '../ui/Card'
import Icon from '../ui/Icon'
import { formatRupiah } from '../../utils/format'

const total = 400000
const rows = [
  ['Total Sewa Lapangan (2 Jam)', total, 'text-on-surface'],
  ['DP Online Terverifikasi (50%)', total / 2, 'text-primary'],
  ['Sisa Pelunasan di Kasir GOR', total / 2, 'text-on-surface'],
]

export default function SettlementPreviewCard() {
  return (
    <Card variant="elevated" padding="lg" className="flex flex-col gap-gutter-lg h-full">
      <header className="flex flex-col gap-gutter-xs">
        <span className="font-mono text-label-md text-primary uppercase">[ SIMULASI TRANSAKSI ]</span>
        <h2 className="font-headline text-headline-md uppercase text-on-surface">ALUR PELUNASAN TRANSPARAN</h2>
      </header>
      <div className="flex flex-col border-2 border-outline bg-surface">
        {rows.map(([label, val, cls], i) => (
          <div key={label} className={`flex items-center justify-between gap-gutter-md px-gutter-md py-gutter-md ${i < rows.length - 1 ? 'border-b-2 border-outline' : ''}`}>
            <span className="font-body text-body-md text-on-surface-variant">{label}</span>
            <span className={`font-mono text-mono-md tabular-nums ${cls}`}>{formatRupiah(val)}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-gutter-sm bg-primary text-on-primary px-gutter-md py-gutter-sm border-2 border-obsidian mt-auto">
        <Icon name="admin_panel_settings" className="text-title-md" />
        <span className="font-mono text-label-md uppercase">AKSES TERPISAH: OWNER GOR & KASIR LAPANGAN</span>
      </div>
    </Card>
  )
}