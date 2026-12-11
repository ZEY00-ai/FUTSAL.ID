import { useRef, useState } from 'react'
import { toPng } from 'html-to-image'
import Button from '../ui/Button'
import Badge from '../ui/Badge'

const RANK_LABEL = { scorer: 'TOP SCORER', glove: 'GOLDEN GLOVE', playmaker: 'PLAYMAKER', motm: 'MOTM' }

export default function ShareablePlayerCard({ player, ranks }) {
  const ref = useRef(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const best = Object.entries(ranks || {}).filter(([, r]) => r).sort((a, b) => a[1] - b[1])[0]
  const slug = player.name.toLowerCase().replace(/\s+/g, '-')

  const render = async () => toPng(ref.current, { pixelRatio: 2, cacheBust: true, backgroundColor: '#09090B' })

  const download = async () => {
    setBusy(true); setError('')
    try {
      const url = await render()
      const a = document.createElement('a')
      a.href = url; a.download = `lapang-${slug}.png`; a.click()
    } catch { setError('Gagal membuat gambar. Coba lagi.') }
    setBusy(false)
  }

  const share = async () => {
    setBusy(true); setError('')
    try {
      const url = await render()
      const blob = await (await fetch(url)).blob()
      const file = new File([blob], `lapang-${slug}.png`, { type: 'image/png' })
      if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], title: `Kartu pemain ${player.name}`, text: 'Statistik futsalku di LAPANG.ID' })
      else window.open(`https://wa.me/?text=${encodeURIComponent(`Statistik futsalku di LAPANG.ID: ${player.goals} gol, ${player.assists} assist, ${player.saves} save. lapang.id`)}`, '_blank', 'noreferrer')
    } catch (e) { if (e?.name !== 'AbortError') setError('Gagal membagikan kartu.') }
    setBusy(false)
  }

  return (
    <div className="flex flex-col gap-gutter-md">
      <div ref={ref} className="bg-obsidian border-2 border-primary p-gutter-lg brutal-shadow-lime pitch-grid-bg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <span className="font-display text-headline-sm uppercase text-primary">LAPANG.ID</span>
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">PLAYER CARD</span>
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <h3 className="font-display text-display-lg-mobile uppercase text-on-surface leading-none">{player.name}</h3>
          <div className="flex gap-gutter-xs"><Badge variant="lime">{player.position}</Badge><Badge variant="muted">{player.gor}</Badge></div>
        </div>
        <div className="grid grid-cols-4 gap-gutter-xs">
          {[['GOL', player.goals], ['ASSIST', player.assists], ['SAVE', player.saves], ['MOTM', player.motm]].map(([l, v]) => (
            <div key={l} className="bg-charcoal border-2 border-outline py-gutter-sm flex flex-col items-center">
              <span className="font-mono text-headline-md tabular-nums text-primary">{v}</span>
              <span className="font-mono text-label-sm text-on-surface-variant">{l}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t-2 border-outline pt-gutter-sm font-mono text-label-sm uppercase">
          <span className="text-on-surface-variant tabular-nums">{player.matches} PERTANDINGAN</span>
          <span className="text-primary">{best ? `#${best[1]} ${RANK_LABEL[best[0]]} KOTA` : 'BELUM BERPERINGKAT'}</span>
        </div>
      </div>
      <div className="flex flex-wrap gap-gutter-sm">
        <Button onClick={download} disabled={busy}>{busy ? 'MEMPROSES…' : 'UNDUH PNG'}</Button>
        <Button variant="secondary" onClick={share} disabled={busy}>BAGIKAN</Button>
      </div>
      {error && <span role="alert" className="font-mono text-label-sm text-error uppercase">{error}</span>}
    </div>
  )
}