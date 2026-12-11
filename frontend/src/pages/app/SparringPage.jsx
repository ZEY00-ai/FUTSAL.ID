import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import MyTeamStatusBar from '../../components/sparring/MyTeamStatusBar'
import SparringFilterBar from '../../components/sparring/SparringFilterBar'
import SparringMatchCard from '../../components/sparring/SparringMatchCard'
import IncomingChallengeBox from '../../components/sparring/IncomingChallengeBox'
import PostSparringModal from '../../components/sparring/PostSparringModal'
import Icon from '../../components/ui/Icon'
import { getMyTeam, getSparringPosts, getIncomingChallenges, createSparringPost, respondChallenge, challengePost } from '../../services/sparringService'
import { useAuthStore } from '../../store/useAuthStore'

export default function SparringPage() {
  const user = useAuthStore((s) => s.user)
  const [params, setParams] = useSearchParams()
  const [team, setTeam] = useState(null)
  const [posts, setPosts] = useState(null)
  const [challenges, setChallenges] = useState([])
  const [challenged, setChallenged] = useState(() => new Set())
  const [busyId, setBusyId] = useState(null)
  const [notice, setNotice] = useState(null)
  const [postOpen, setPostOpen] = useState(params.get('post') === '1')
  const [filters, setFilters] = useState({ city: user?.city || 'Kota Padang', level: '', scheme: '', verifiedOnly: false })

  useEffect(() => {
    let off = false
    Promise.all([getMyTeam(), getSparringPosts(), getIncomingChallenges()]).then(([t, p, c]) => {
      if (off) return
      setTeam(t); setPosts(p); setChallenges(c)
    })
    return () => { off = true }
  }, [])

  const visible = useMemo(() => (posts || []).filter((p) =>
    p.city === filters.city && (!filters.level || p.level === filters.level) &&
    (!filters.scheme || p.scheme === filters.scheme) && (!filters.verifiedOnly || p.verifiedCourt)
  ), [posts, filters])

  const pad = (n) => String(n).padStart(2, '0')
  const defaults = params.get('venue')
    ? { venueName: params.get('venue'), courtName: params.get('court'), dateISO: params.get('date'), start: `${pad(params.get('start'))}:00`, end: `${pad(params.get('end'))}:00`, fee: Number(params.get('total')) || undefined }
    : {}

  const closePost = () => { setPostOpen(false); if (params.toString()) setParams({}, { replace: true }) }

  const onPost = async (payload) => {
    const created = await createSparringPost(payload)
    setPosts((p) => [created, ...p])
    if (payload.city !== filters.city) setFilters((f) => ({ ...f, city: payload.city }))
    setNotice('JADWAL TANDING TERPOSTING. TIM LAIN KINI BISA MENANTANG.')
  }

  const onChallenge = async (post) => {
    setBusyId(post.id)
    await challengePost(post.id, team.id)
    setChallenged((s) => new Set(s).add(post.id))
    setBusyId(null)
    setNotice(`TANTANGAN TERKIRIM KE ${post.teamName}.`)
  }

  const onRespond = async (c, decision) => {
    await respondChallenge(c.id, decision)
    setChallenges((list) => list.map((x) => {
      if (x.id === c.id) return { ...x, status: decision === 'accept' ? 'accepted' : 'rejected' }
      if (decision === 'accept' && x.postId === c.postId && x.status === 'pending') return { ...x, status: 'rejected' }
      return x
    }))
    if (decision === 'accept') {
      setPosts((p) => p.map((x) => (x.id === c.postId ? { ...x, status: 'matched' } : x)))
      setNotice(`${c.fromTeam} DITERIMA. TANTANGAN LAIN OTOMATIS DITOLAK.`)
    }
  }

  if (!team || !posts) return <p className="font-mono text-label-md text-on-surface-variant uppercase border-2 border-dashed border-outline p-gutter-lg">MEMUAT PAPAN SPARRING…</p>

  return (
    <div className="flex flex-col gap-gutter-xl">
      <header className="flex flex-col gap-gutter-xs">
        <span className="font-mono text-label-md text-primary uppercase">[ PAPAN SPARRING ]</span>
        <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface">CARI LAWAN SELEVEL</h1>
      </header>

      <MyTeamStatusBar team={team} onPost={() => setPostOpen(true)} />

      {notice && (
        <div role="status" className="flex items-center gap-gutter-sm border-2 border-obsidian bg-primary text-on-primary px-gutter-md py-gutter-sm font-mono text-label-md uppercase">
          <Icon name="check_circle" /> {notice}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-gutter-xl items-start">
        <div className="flex flex-col gap-gutter-lg min-w-0">
          <SparringFilterBar filters={filters} onChange={(patch) => setFilters((f) => ({ ...f, ...patch }))} total={visible.length} />
          {visible.length === 0 ? (
            <p className="font-body text-body-md text-on-surface-variant border-2 border-dashed border-outline p-gutter-lg">Tidak ada jadwal yang cocok. Longgarkan filter atau posting jadwalmu sendiri.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              {visible.map((p) => <SparringMatchCard key={p.id} post={p} challenged={challenged.has(p.id)} busy={busyId === p.id} onChallenge={onChallenge} />)}
            </div>
          )}
        </div>
        <aside className="xl:sticky xl:top-24">
          <IncomingChallengeBox challenges={challenges} onRespond={onRespond} />
        </aside>
      </div>

      {postOpen && <PostSparringModal open onClose={closePost} onSubmit={onPost} team={team} defaults={defaults} />}
    </div>
  )
}