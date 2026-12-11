import { useEffect, useState } from 'react'
import MatchClockHeader from '../../components/match/MatchClockHeader'
import ScoreFoulBoard from '../../components/match/ScoreFoulBoard'
import PlayerQuickStatRow from '../../components/match/PlayerQuickStatRow'
import AssistPickerModal from '../../components/match/AssistPickerModal'
import MotmSelectorModal from '../../components/match/MotmSelectorModal'
import MatchEventLog from '../../components/match/MatchEventLog'
import OfflineQueueBar from '../../components/match/OfflineQueueBar'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import { useScoreboardStore } from '../../store/useScoreboardStore'
import { syncMatchEvents, submitMatchResult } from '../../services/matchService'

export default function LiveScoreboardPage() {
  const s = useScoreboardStore()
  const { match, offlineQueue } = s
  const [offline, setOffline] = useState(false)
  const [assistFor, setAssistFor] = useState(null) // { side, scorerId }
  const [motmOpen, setMotmOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [verified, setVerified] = useState(false)

  // Jam hitung mundur
  useEffect(() => {
    if (!match.running) return undefined
    const t = setInterval(() => useScoreboardStore.getState().tick(), 1000)
    return () => clearInterval(t)
  }, [match.running])

  // Antrean offline: sinkron otomatis saat online
  const queueSig = offlineQueue.map((e) => e.id).join(',')
  useEffect(() => {
    if (offline || !queueSig) return undefined
    const ids = new Set(queueSig.split(','))
    const events = useScoreboardStore.getState().offlineQueue.filter((e) => ids.has(e.id))
    let off = false
    syncMatchEvents(events).then(() => {
      if (off) return
      useScoreboardStore.setState((st) => ({ offlineQueue: st.offlineQueue.filter((e) => !ids.has(e.id)) }))
    })
    return () => { off = true }
  }, [offline, queueSig])

  const manualSync = async () => {
    const events = useScoreboardStore.getState().offlineQueue
    await syncMatchEvents(events)
    s.clearQueue()
  }

  const locked = match.finalized
  const scorer = assistFor ? match[assistFor.side].players.find((p) => p.id === assistFor.scorerId) : null

  const confirmMotm = async (playerId) => {
    setBusy(true)
    s.setMotm(playerId)
    s.finalize()
    await submitMatchResult(useScoreboardStore.getState().match)
    setBusy(false)
    setMotmOpen(false)
    setVerified(true)
  }

  const motm = [...match.home.players, ...match.away.players].find((p) => p.id === match.motmId)

  return (
    <div className="flex flex-col gap-gutter-xl">
      <header className="flex flex-wrap items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-md text-primary uppercase">[ LIVE SCOREBOARD ]</span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface">PAPAN SKOR DIGITAL</h1>
        </div>
        <Button variant="secondary" onClick={() => { s.newMatch(); setVerified(false) }}>MATCH BARU</Button>
      </header>

      <OfflineQueueBar offline={offline} queueLength={offlineQueue.length} onToggleOffline={() => setOffline((v) => !v)} onSync={manualSync} />

      {locked && (
        <Card variant="lime" padding="lg" className="flex flex-col gap-gutter-sm">
          <Badge variant={verified ? 'lime' : 'muted'}>{verified ? 'HASIL TERVERIFIKASI' : 'MENUNGGU VALIDASI'}</Badge>
          <h2 className="font-headline text-headline-md uppercase text-on-surface">{match.home.name} {match.home.score} - {match.away.score} {match.away.name}</h2>
          {motm && <p className="font-mono text-label-md text-primary uppercase">MOTM: {motm.name}</p>}
          <p className="font-body text-body-md text-on-surface-variant">Statistik pemain sudah masuk klasemen. Buka Klasemen untuk melihat perubahan peringkat.</p>
          <div><Button to="/app/klasemen">LIHAT KLASEMEN →</Button></div>
        </Card>
      )}

      <MatchClockHeader match={match} onToggle={s.toggleClock} onNextPeriod={s.nextPeriod} onFinish={() => setMotmOpen(true)} />
      <ScoreFoulBoard match={match} />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-gutter-lg items-start">
        {['home', 'away'].map((side) => (
          <Card key={side} variant="inset" padding="none">
            <h2 className="font-headline text-headline-sm uppercase text-primary p-gutter-md border-b-2 border-outline">{match[side].name}</h2>
            <ul>
              {match[side].players.map((p) => (
                <PlayerQuickStatRow key={p.id} player={p} disabled={locked}
                  onGoal={() => setAssistFor({ side, scorerId: p.id })}
                  onSave={() => s.addSave(side, p.id)}
                  onFoul={() => s.addFoul(side, p.id)} />
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <MatchEventLog match={match} onUndo={s.undoLast} />

      {assistFor && (
        <AssistPickerModal open scorer={scorer} players={match[assistFor.side].players} onClose={() => setAssistFor(null)}
          onPick={(assistId) => { s.addGoal(assistFor.side, assistFor.scorerId, assistId); setAssistFor(null) }} />
      )}
      {motmOpen && <MotmSelectorModal open match={match} busy={busy} onClose={() => setMotmOpen(false)} onConfirm={confirmMotm} />}
    </div>
  )
}