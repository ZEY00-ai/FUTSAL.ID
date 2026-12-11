import { useState } from 'react'
import Card from '../ui/Card'
import Badge from '../ui/Badge'

const stats = [
  { t: 'LARAVEL', s: 'Backend Core' },
  { t: 'REACT', s: 'Pitch UI' },
  { t: 'POSTGRES + REDIS', s: 'Anti-Double Booking' },
]

// Letakkan foto monokrom di public/creator.jpg — bila belum ada, tampil inisial
export default function CreatorProfileCard({ name = 'DAFFA ABRAR', role = 'SYSTEM ARCHITECT & FULL-STACK DEVELOPER' }) {
  const [imgOk, setImgOk] = useState(true)
  const initials = name.split(' ').map((w) => w[0]).join('')

  return (
    <Card variant="lime" className="pitch-grid-bg flex flex-col gap-gutter-md">
      <header className="flex items-center justify-between gap-gutter-sm">
        <span className="font-mono text-label-sm text-on-surface-variant uppercase">CREATOR CARD • ID-001</span>
        <Badge variant="lime">......</Badge>
      </header>
      <div className="flex flex-col gap-gutter-md">
        <div className="aspect-square w-full max-w-xs mx-auto border-2 border-outline-bright bg-surface flex items-center justify-center overflow-hidden">
          {imgOk ? (
            <img src="/creator/daffa.jpg" alt={`Potret monokrom ${name}, pembuat LAPANG.ID`} onError={() => setImgOk(false)} className="w-full h-full object-cover grayscale" />
          ) : (
            <span className="font-display text-display-xl text-primary">{initials}</span>
          )}
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface">{name}</h1>
          <span className="font-mono text-label-md text-primary uppercase">{role}</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-gutter-sm">
        {stats.map((s) => (
          <div key={s.t} className="bg-surface border-2 border-outline p-gutter-sm flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-sm text-on-surface uppercase">{s.t}</span>
            <span className="font-body text-label-sm text-on-surface-variant">{s.s}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}