import Card from '../ui/Card'
import Input from '../ui/Input'
import { CITIES } from '../../data/mockVenues'
import { SPARRING_LEVELS, COST_SCHEMES } from '../../data/mockSparring'

const chip = (on) => `border-2 px-gutter-sm py-gutter-sm font-mono text-label-sm uppercase ${on ? 'bg-primary text-on-primary border-obsidian' : 'bg-surface text-on-surface border-outline hover:border-primary'}`

export default function SparringFilterBar({ filters, onChange, total }) {
  return (
    <Card variant="plain" className="flex flex-col gap-gutter-md">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-gutter-md items-end">
        <Input id="sp-city" as="select" label="Kota" value={filters.city} onChange={(e) => onChange({ city: e.target.value })}>
          {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </Input>
        <span className="font-mono text-label-md text-on-surface-variant uppercase tabular-nums pb-gutter-sm">{total} JADWAL DITEMUKAN</span>
      </div>
      <div className="flex flex-col gap-gutter-sm">
        <div className="flex flex-wrap items-center gap-gutter-xs" role="group" aria-label="Level">
          <span className="font-mono text-label-sm text-on-surface-variant uppercase mr-gutter-sm">LEVEL</span>
          {['', ...SPARRING_LEVELS].map((l) => <button key={l || 'all'} type="button" aria-pressed={filters.level === l} onClick={() => onChange({ level: l })} className={chip(filters.level === l)}>{l || 'SEMUA'}</button>)}
        </div>
        <div className="flex flex-wrap items-center gap-gutter-xs" role="group" aria-label="Skema biaya">
          <span className="font-mono text-label-sm text-on-surface-variant uppercase mr-gutter-sm">SKEMA</span>
          {['', ...COST_SCHEMES].map((l) => <button key={l || 'all'} type="button" aria-pressed={filters.scheme === l} onClick={() => onChange({ scheme: l })} className={chip(filters.scheme === l)}>{l || 'SEMUA'}</button>)}
          <button type="button" aria-pressed={filters.verifiedOnly} onClick={() => onChange({ verifiedOnly: !filters.verifiedOnly })} className={`${chip(filters.verifiedOnly)} ml-gutter-sm`}>✓ LAPANGAN TERVERIFIKASI</button>
        </div>
      </div>
    </Card>
  )
}