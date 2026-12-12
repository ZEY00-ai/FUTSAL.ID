import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { formatRupiah } from '../../utils/format'

export default function VenueManagementTable({ venues, rateOf, onPatch }) {
  return (
    <Card variant="plain" padding="none">
      <header className="p-gutter-md border-b-2 border-outline"><h2 className="font-headline text-headline-sm uppercase text-on-surface">GOR MITRA ({venues.length})</h2></header>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left">
          <thead><tr className="font-mono text-label-sm text-on-surface-variant uppercase border-b-2 border-outline">{['GOR', 'Kota', 'Lap.', 'GMV / Bulan', 'Komisi', 'Status', ''].map((h) => <th key={h} className="px-gutter-md py-gutter-sm font-normal">{h}</th>)}</tr></thead>
          <tbody>
            {venues.map((v) => (
              <tr key={v.id} className={`border-t border-outline ${v.active ? '' : 'opacity-60'}`}>
                <td className="px-gutter-md py-gutter-sm font-body text-body-md text-on-surface">{v.name}</td>
                <td className="px-gutter-md py-gutter-sm font-mono text-label-sm text-on-surface-variant">{v.city}</td>
                <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm tabular-nums">{v.courts}</td>
                <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm tabular-nums">{formatRupiah(v.monthlyGmv)}</td>
                <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm tabular-nums text-primary">{rateOf(v)}%{v.commissionOverride != null && ' *'}</td>
                <td className="px-gutter-md py-gutter-sm"><div className="flex flex-wrap gap-gutter-xs"><Badge variant={v.active ? 'lime' : 'muted'}>{v.active ? 'AKTIF' : 'NONAKTIF'}</Badge>{v.verified && <Badge variant="white">VERIFIED</Badge>}</div></td>
                <td className="px-gutter-md py-gutter-sm"><div className="flex flex-wrap justify-end gap-gutter-xs">
                  <Button size="sm" variant="secondary" onClick={() => onPatch(v.id, { verified: !v.verified }, v.verified ? 'Mencabut verifikasi' : 'Memverifikasi')}>{v.verified ? 'CABUT VERIF' : 'VERIFIKASI'}</Button>
                  <Button size="sm" variant={v.active ? 'outlineDanger' : 'primary'} onClick={() => onPatch(v.id, { active: !v.active }, v.active ? 'Menonaktifkan' : 'Mengaktifkan')}>{v.active ? 'NONAKTIFKAN' : 'AKTIFKAN'}</Button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="p-gutter-md font-mono text-label-sm text-on-surface-variant uppercase border-t border-outline">* KOMISI KHUSUS MENIMPA TARIF PLATFORM</p>
    </Card>
  )
}