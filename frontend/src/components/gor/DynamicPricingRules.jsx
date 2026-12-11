import Card from '../ui/Card'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import { RATE_LABEL } from '../../data/mockVenues'
import { formatRupiah } from '../../utils/format'

const RULES = [['siang', 'Hari kerja, sebelum 17:00'], ['malam', 'Hari kerja, 17:00 ke atas'], ['akhirPekan', 'Sabtu & Minggu, seharian']]

export default function DynamicPricingRules({ courts, rates, dirty, saving, onChange, onBulk, onSave }) {
  return (
    <Card variant="elevated" padding="none">
      <header className="flex flex-wrap items-center justify-between gap-gutter-sm p-gutter-md border-b-2 border-outline">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-sm uppercase text-on-surface">TARIF DINAMIS PER LAPANGAN</h2>
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">Harga otomatis mengikuti jam & hari</span>
        </div>
        <div className="flex flex-wrap gap-gutter-xs">
          <Button size="sm" variant="secondary" onClick={() => onBulk(-10)}>−10%</Button>
          <Button size="sm" variant="secondary" onClick={() => onBulk(10)}>+10%</Button>
          <Button size="sm" onClick={onSave} disabled={!dirty || saving}>{saving ? 'MENYIMPAN…' : dirty ? 'SIMPAN TARIF' : 'TERSIMPAN'}</Button>
        </div>
      </header>
      <ul>
        {courts.map((c) => (
          <li key={c.id} className="p-gutter-md border-t border-outline first:border-t-0 flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm"><span className="font-headline text-headline-sm uppercase text-primary">{c.name}</span><Badge variant="muted">{c.floor}</Badge></div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
              {RULES.map(([k, hint]) => (
                <label key={k} className="flex flex-col gap-gutter-xs border-2 border-outline bg-surface p-gutter-sm focus-within:border-primary">
                  <span className="font-mono text-label-sm text-on-surface uppercase">{RATE_LABEL[k]}</span>
                  <span className="font-body text-label-sm text-on-surface-variant">{hint}</span>
                  <input type="number" min="0" step="5000" value={rates[c.id][k]} onChange={(e) => onChange(c.id, k, Number(e.target.value))}
                    className="bg-transparent font-mono text-mono-md tabular-nums text-primary outline-none w-full" aria-label={`${c.name} ${RATE_LABEL[k]}`} />
                  <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">{formatRupiah(rates[c.id][k])} / JAM</span>
                </label>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </Card>
  )
}