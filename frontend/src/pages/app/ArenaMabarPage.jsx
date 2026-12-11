import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import MabarSessionHeader from '../../components/mabar/MabarSessionHeader'
import ParticipantRosterList from '../../components/mabar/ParticipantRosterList'
import WaitlistQueueList from '../../components/mabar/WaitlistQueueList'
import TeamShuffleBoard from '../../components/mabar/TeamShuffleBoard'
import PaymentProofModal from '../../components/mabar/PaymentProofModal'
import CreateMabarModal from '../../components/mabar/CreateMabarModal'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Card from '../../components/ui/Card'
import { useMabarStore } from '../../store/useMabarStore'
import { useAuthStore } from '../../store/useAuthStore'
import { formatDateShort } from '../../utils/format'

export default function ArenaMabarPage() {
  const user = useAuthStore((s) => s.user)
  const sessions = useMabarStore((s) => s.sessions)
  const { cancelParticipant, setPaid, resetDemo } = useMabarStore()
  const [params, setParams] = useSearchParams()

  const [showAll, setShowAll] = useState(false)
  const [selected, setSelected] = useState(null)
  const [createOpen, setCreateOpen] = useState(params.get('new') === '1')
  const [proofOpen, setProofOpen] = useState(false)

  // Prefill dari E-Tiket (tombol 1-klik)
  const pad = (n) => String(n).padStart(2, '0')
  const defaults = params.get('venue')
    ? {
        venueName: params.get('venue'), courtName: `${params.get('court')} (${(params.get('floor') || '').toUpperCase()})`,
        dateISO: params.get('date'), startTime: `${pad(params.get('start'))}:00`, endTime: `${pad(params.get('end'))}:00`,
        totalCost: Number(params.get('total')) || undefined,
      }
    : {}

  const mine = sessions.filter((s) => s.hostPhone === user.phone || s.participants.some((p) => p.phone === user.phone))
  const list = showAll ? sessions : mine
  const session = list.find((s) => s.shortCode === selected) || list[0]
  const isHost = !!session && session.hostPhone === user.phone
  const me = session?.participants.find((p) => p.phone === user.phone) || null

  const closeCreate = () => { setCreateOpen(false); if (params.toString()) setParams({}, { replace: true }) }

  return (
    <div className="flex flex-col gap-gutter-xl">
      <header className="flex flex-wrap items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-md text-primary uppercase">[ ARENA MABAR ]</span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface">KELOLA MABAR & PATUNGAN</h1>
        </div>
        <Button size="lg" onClick={() => setCreateOpen(true)}>+ BUAT LINK MABAR</Button>
      </header>

      <div className="flex flex-wrap items-center gap-gutter-sm">
        {list.map((s) => (
          <button key={s.shortCode} type="button" aria-pressed={session?.shortCode === s.shortCode} onClick={() => setSelected(s.shortCode)}
            className={`border-2 px-gutter-md py-gutter-sm text-left flex flex-col ${session?.shortCode === s.shortCode ? 'bg-primary text-on-primary border-obsidian' : 'bg-surface-container border-outline text-on-surface hover:border-primary'}`}>
            <span className="font-headline text-headline-sm uppercase leading-none">{s.title}</span>
            <span className="font-mono text-label-sm tabular-nums">{formatDateShort(s.dateISO)} • {s.startTime}</span>
          </button>
        ))}
        <button type="button" onClick={() => setShowAll((v) => !v)} className="font-mono text-label-sm uppercase text-on-surface-variant hover:text-primary underline">
          {showAll ? 'HANYA SESI SAYA' : 'LIHAT SEMUA SESI (DEMO)'}
        </button>
        {showAll && <button type="button" onClick={resetDemo} className="font-mono text-label-sm uppercase text-on-surface-variant hover:text-error underline">RESET DATA DEMO</button>}
      </div>

      {!session ? (
        <Card variant="inset" padding="xl" className="flex flex-col gap-gutter-md items-start border-dashed">
          <Badge variant="muted">BELUM ADA SESI</Badge>
          <h2 className="font-headline text-headline-md uppercase text-on-surface">BUAT MABAR PERTAMAMU</h2>
          <p className="font-body text-body-md text-on-surface-variant">Buat link, tempel ke grup WhatsApp, dan peserta bisa daftar tanpa login.</p>
          <Button onClick={() => setCreateOpen(true)}>+ BUAT LINK MABAR</Button>
        </Card>
      ) : (
        <>
          <MabarSessionHeader session={session} />
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <Badge variant={isHost ? 'lime' : 'muted'}>{isHost ? 'KAMU HOST' : 'KAMU PESERTA'}</Badge>
            <Link to={`/m/${session.shortCode}`} className="font-mono text-label-sm uppercase text-primary hover:underline">BUKA HALAMAN PUBLIK →</Link>
          </div>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-gutter-lg items-start">
            <ParticipantRosterList
              session={session} meId={me?.id} isHost={isHost}
              onVerify={(id, v) => setPaid(session.shortCode, id, v)}
              onRemove={(id) => cancelParticipant(session.shortCode, id)}
              onUpload={() => setProofOpen(true)}
            />
            <div className="flex flex-col gap-gutter-lg">
              <WaitlistQueueList session={session} meId={me?.id} isHost={isHost} onRemove={(id) => cancelParticipant(session.shortCode, id)} />
              <TeamShuffleBoard key={session.shortCode} session={session} isHost={isHost} />
            </div>
          </div>
          <PaymentProofModal open={proofOpen} onClose={() => setProofOpen(false)} session={session} participant={me} />
        </>
      )}

      {createOpen && <CreateMabarModal open onClose={closeCreate} defaults={defaults} onCreated={(s) => { setSelected(s.shortCode); setShowAll(false) }} />}
    </div>
  )
}