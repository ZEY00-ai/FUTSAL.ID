import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import MabarSessionHeader from '../../components/mabar/MabarSessionHeader'
import ZeroLoginJoinForm from '../../components/mabar/ZeroLoginJoinForm'
import ParticipantRosterList from '../../components/mabar/ParticipantRosterList'
import WaitlistQueueList from '../../components/mabar/WaitlistQueueList'
import TeamShuffleBoard from '../../components/mabar/TeamShuffleBoard'
import PaymentProofModal from '../../components/mabar/PaymentProofModal'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { useMabarStore, readClaimToken } from '../../store/useMabarStore'
import { useAuthStore } from '../../store/useAuthStore'

export default function PublicMabarPage() {
  const { shortCode } = useParams()
  const session = useMabarStore((s) => s.sessions.find((x) => x.shortCode === shortCode))
  const { cancelParticipant, setPaid } = useMabarStore()
  const user = useAuthStore((s) => s.user)
  const [proofOpen, setProofOpen] = useState(false)

  const token = readClaimToken(shortCode)
  const me = session?.participants.find((p) => p.claimToken && p.claimToken === token) || null
  const isHost = !!session && ((user && user.phone === session.hostPhone) || (me && me.phone === session.hostPhone))

  return (
    <div className="min-h-screen bg-surface">
      <header className="border-b-2 border-outline">
        <div className="max-w-5xl mx-auto px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-md">
          <Link to="/" className="flex items-center gap-gutter-sm">
            <span className="font-display text-headline-sm uppercase text-on-surface">LAPANG.ID</span>
            <Badge variant="lime">OPEN MABAR</Badge>
          </Link>
          <Button to="/auth" variant="ghost" size="sm">{user ? 'BUKA PORTAL' : 'MASUK / DAFTAR'}</Button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-gutter-md py-gutter-lg pb-section flex flex-col gap-gutter-lg">
        {!session ? (
          <Card variant="red" padding="xl" className="flex flex-col gap-gutter-md items-start">
            <Badge variant="error">LINK TIDAK DITEMUKAN</Badge>
            <h1 className="font-display text-display-lg-mobile uppercase text-on-surface">SESI MABAR TIDAK ADA</h1>
            <p className="font-body text-body-md text-on-surface-variant">Link <span className="font-mono text-on-surface">/m/{shortCode}</span> tidak cocok dengan sesi mana pun. Minta link terbaru ke host.</p>
            <Button to="/">KE BERANDA</Button>
          </Card>
        ) : (
          <>
            <MabarSessionHeader session={session} />
            <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-gutter-lg items-start">
              <ZeroLoginJoinForm
                session={session} me={me}
                onUploadProof={() => setProofOpen(true)}
                onCancel={() => { if (me) cancelParticipant(shortCode, me.id) }}
              />
              <div className="flex flex-col gap-gutter-lg min-w-0">
                <ParticipantRosterList
                  session={session} meId={me?.id} isHost={isHost}
                  onVerify={(id, v) => setPaid(shortCode, id, v)}
                  onRemove={(id) => cancelParticipant(shortCode, id)}
                  onUpload={() => setProofOpen(true)}
                />
                <WaitlistQueueList session={session} meId={me?.id} isHost={isHost} onRemove={(id) => cancelParticipant(shortCode, id)} />
              </div>
            </div>
            <TeamShuffleBoard session={session} isHost={isHost} />
            <PaymentProofModal open={proofOpen} onClose={() => setProofOpen(false)} session={session} participant={me} />
          </>
        )}
      </main>
    </div>
  )
}   