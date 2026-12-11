import { useState } from 'react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'

const score = (p) => p.goals * 3 + p.assists * 2 + p.saves
export default function MotmSelectorModal({ open, onClose, match, busy, onConfirm }) {
  const all = [...match.home.players.map((p) => ({ ...p, team: match.home.name })), ...match.away.players.map((p) => ({ ...p, team: match.away.name }))]
  const suggested = [...all].sort((a, b) => score(b) - score(a))[0]
  const [pick, setPick] = useState(match.motmId || suggested?.id)

  return (
    <Modal open={open} onClose={onClose} eyebrow="[ VALIDASI HASIL ]" title="PILIH MAN OF THE MATCH"
      footer={<><Button variant="secondary" onClick={onClose} disabled={busy}>KEMBALI</Button><Button onClick={() => onConfirm(pick)} disabled={!pick || busy}>{busy ? 'MEMVALIDASI…' : 'VALIDASI & KIRIM KE KLASEMEN'}</Button></>}>
      <div className="flex items-center justify-between border-2 border-primary bg-surface px-gutter-md py-gutter-sm font-mono text-mono-md tabular-nums">
        <span className="text-on-surface">{match.home.name}</span>
        <span className="text-primary">{match.home.score} - {match.away.score}</span>
        <span className="text-on-surface">{match.away.name}</span>
      </div>
      <div role="radiogroup" aria-label="Man of the match" className="grid grid-cols-1 gap-gutter-xs">
        {all.map((p) => (
          <button key={p.id} type="button" role="radio" aria-checked={pick === p.id} onClick={() => setPick(p.id)}
            className={`flex items-center justify-between gap-gutter-sm border-2 px-gutter-md py-gutter-sm text-left ${pick === p.id ? 'bg-primary text-on-primary border-obsidian' : 'bg-surface text-on-surface border-outline hover:border-primary'}`}>
            <span className="flex flex-col"><span className="font-body text-body-md">{p.name}</span><span className="font-mono text-label-sm opacity-70">{p.team}</span></span>
            <span className="font-mono text-label-sm tabular-nums">{p.goals}G {p.assists}A {p.saves}S{suggested?.id === p.id ? ' ★' : ''}</span>
          </button>
        ))}
      </div>
    </Modal>
  )
}