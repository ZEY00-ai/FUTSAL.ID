import { useState } from 'react'
import Card from '../ui/Card'
import Icon from '../ui/Icon'
import Tabs from '../ui/Tabs'
import { pad2 } from '../../utils/format'

const tabs = [
  { id: 'kota', label: '[ KOTA ]' },
  { id: 'gor', label: '[ PER GOR ]' },
  { id: 'grup', label: '[ GRUP MABAR ]' },
]

const board = {
  kota: [
    ['TOP SCORER', 'Raka Pratama', '18 GOL'],
    ['GOLDEN GLOVE', 'Dimas Saputra', '42 SAVE'],
    ['TOP PLAYMAKER', 'Fajar Nugroho', '14 ASSIST'],
  ],
  gor: [
    ['TOP SCORER • GOR ARENA', 'Bima Sakti', '15 GOL'],
    ['GOLDEN GLOVE • GOR ARENA', 'Andi Wijaya', '31 SAVE'],
    ['TOP PLAYMAKER • GOR ARENA', 'Bagas Kencana', '11 ASSIST'],
  ],
  grup: [
    ['TOP SCORER • MABAR KAMIS', 'Ilham Maulana', '12 GOL'],
    ['GOLDEN GLOVE • MABAR KAMIS', 'Reza Pahlevi', '27 SAVE'],
    ['TOP PLAYMAKER • MABAR KAMIS', 'Taufik Hidayat', '09 ASSIST'],
  ],
}

function ScoreboardPreview() {
  const [home, setHome] = useState(4)
  const [fouls, setFouls] = useState(5)
  const [paused, setPaused] = useState(false)

  return (
    <div className="bg-surface border-2 border-outline-bright p-gutter-lg flex flex-col gap-gutter-md max-w-md w-full mx-auto">
      <div className="flex items-center justify-between gap-gutter-sm pb-gutter-md border-b-2 border-outline">
        <div className="flex items-center gap-gutter-sm">
          <span className="font-mono text-label-md text-on-surface-variant uppercase">BABAK 02</span>
          <span className="font-mono text-mono-md text-primary tabular-nums">18:45</span>
        </div>
        <button type="button" onClick={() => setPaused((p) => !p)} className="inline-flex items-center gap-gutter-xs bg-error text-on-error border-2 border-obsidian px-gutter-sm py-gutter-xs uppercase">
          <Icon name={paused ? 'play_arrow' : 'pause'} className="text-label-lg" />
          <span className="font-mono text-label-sm">{paused ? 'START' : 'PAUSE'}</span>
        </button>
      </div>

      <div className="grid grid-cols-3 items-center gap-gutter-sm py-gutter-md bg-surface-container border-2 border-outline px-gutter-md">
        <div className="flex flex-col items-center gap-gutter-xs">
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">HOME</span>
          <span className="font-mono text-mono-lg text-primary tabular-nums">{pad2(home)}</span>
        </div>
        <span className="font-mono text-mono-md text-on-surface-variant text-center">VS</span>
        <div className="flex flex-col items-center gap-gutter-xs">
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">AWAY</span>
          <span className="font-mono text-mono-lg text-on-surface tabular-nums">03</span>
        </div>
      </div>

      <div className="flex items-center justify-center bg-error text-on-error px-gutter-md py-gutter-sm">
        <span className="font-mono text-label-md uppercase tabular-nums">FOULS: {fouls} {fouls >= 5 && '(PENALTY ALERT)'}</span>
      </div>

      <div className="grid grid-cols-3 gap-gutter-sm pt-gutter-xs">
        <button type="button" onClick={() => setHome((h) => h + 1)} className="bg-primary text-on-primary border-2 border-obsidian py-gutter-md font-mono text-label-md uppercase hover:translate-y-[1px]">+1 GOL</button>
        <button type="button" className="bg-surface-container text-on-surface border-2 border-outline-bright py-gutter-md font-mono text-label-md uppercase hover:bg-surface-container-high">+1 SAVE</button>
        <button type="button" onClick={() => setFouls((f) => f + 1)} className="bg-surface-container text-error border-2 border-error py-gutter-md font-mono text-label-md uppercase hover:bg-surface-container-high">FOUL</button>
      </div>
    </div>
  )
}

function LeaderboardPreview() {
  const [tab, setTab] = useState('kota')
  return (
    <div className="bg-surface border-2 border-outline-bright p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-md max-w-md w-full mx-auto">
      <header className="flex items-center justify-between gap-gutter-sm pb-gutter-md border-b-2 border-outline">
        <h3 className="font-headline text-headline-sm uppercase text-on-surface">KLASEMEN MUSIM 01</h3>
        <Icon name="leaderboard" className="text-primary text-title-md" />
      </header>
      <Tabs tabs={tabs} value={tab} onChange={setTab} label="Filter klasemen" />
      <div className="flex flex-col gap-gutter-sm">
        {board[tab].map(([label, name, val], i) => (
          <div key={label} className={`flex items-center justify-between gap-gutter-sm bg-surface-container border-2 p-gutter-md ${i === 0 ? 'border-primary' : 'border-outline'}`}>
            <div className="flex flex-col gap-gutter-xs min-w-0">
              <span className={`font-mono text-label-sm uppercase truncate ${i === 0 ? 'text-primary' : 'text-on-surface-variant'}`}>{label}</span>
              <span className="font-body text-body-lg text-on-surface">{name}</span>
            </div>
            <span className={`font-mono text-mono-sm tabular-nums shrink-0 ${i === 0 ? 'text-primary' : 'text-on-surface'}`}>{val}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function PitchsideShowcase() {
  return (
    <section id="scoreboard" className="border-b-2 border-outline scroll-mt-20">
      <div className="max-w-7xl mx-auto px-gutter-lg py-section flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-md text-primary uppercase">[ UTILITAS PINGGIR LAPANGAN ]</span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface text-balance">SCOREBOARD LIVE & KLASEMEN OTOMATIS</h2>
        </div>
        <Card variant="elevated" padding="lg" className="lg:p-gutter-xl grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-start">
          <ScoreboardPreview />
          <LeaderboardPreview />
        </Card>
      </div>
    </section>
  )
}