import Card from '../ui/Card'
import Input from '../ui/Input'
import Badge from '../ui/Badge'
import Icon from '../ui/Icon'
import { CITIES, FLOOR_TYPES } from '../../data/mockVenues'
import { formatDateShort } from '../../utils/format'

export default function VenueFilterBar({ filters, onChange, dateOptions, date, venues, venueId, onVenue }) {
  return (
    <Card variant="plain" className="flex flex-col gap-gutter-md">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        <Input id="f-city" as="select" label="Kota" value={filters.city} onChange={(e) => onChange({ city: e.target.value })}>
          {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </Input>
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-md text-on-surface-variant uppercase">Jenis Lantai</span>
          <div role="group" aria-label="Filter lantai" className="grid grid-cols-4 gap-gutter-xs">
            {['', ...FLOOR_TYPES].map((fl) => (
              <button
                key={fl || 'all'} type="button" aria-pressed={filters.floor === fl}
                onClick={() => onChange({ floor: fl })}
                className={`border-2 py-gutter-sm font-mono text-label-sm uppercase ${filters.floor === fl ? 'bg-primary text-on-primary border-obsidian' : 'bg-surface text-on-surface border-outline hover:border-primary'}`}
              >
                {fl || 'SEMUA'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <span className="font-mono text-label-md text-on-surface-variant uppercase">Tanggal Main</span>
        <div role="group" aria-label="Pilih tanggal" className="flex gap-gutter-xs overflow-x-auto pb-gutter-xs">
          {dateOptions.map((d) => (
            <button
              key={d} type="button" aria-pressed={date === d} onClick={() => onChange({ date: d })}
              className={`shrink-0 border-2 px-gutter-md py-gutter-sm font-mono text-label-md uppercase tabular-nums ${date === d ? 'bg-primary text-on-primary border-obsidian' : 'bg-surface text-on-surface border-outline hover:border-primary'}`}
            >
              {formatDateShort(d)}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <span className="font-mono text-label-md text-on-surface-variant uppercase">GOR Tersedia ({venues.length})</span>
        {venues.length === 0 ? (
          <p className="font-body text-body-md text-on-surface-variant border-2 border-dashed border-outline p-gutter-md">
            Belum ada GOR mitra untuk filter ini. Coba ganti kota atau jenis lantai.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
            {venues.map((v) => (
              <button
                key={v.id} type="button" aria-pressed={venueId === v.id} onClick={() => onVenue(v.id)}
                className={`text-left border-2 p-gutter-md flex flex-col gap-gutter-xs ${venueId === v.id ? 'border-primary bg-surface brutal-shadow-lime' : 'border-outline bg-surface hover:border-on-surface'}`}
              >
                <span className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-headline text-headline-sm uppercase text-on-surface">{v.name}</span>
                  {v.verified && <Badge variant="lime">TERVERIFIKASI</Badge>}
                </span>
                <span className="flex items-start gap-gutter-xs font-body text-body-md text-on-surface-variant">
                  <Icon name="location_on" className="text-title-md shrink-0" /> {v.address}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </Card>
  )
}