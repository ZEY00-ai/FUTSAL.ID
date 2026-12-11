import { useEffect, useMemo, useState } from 'react'
import LeaderboardScopeTabs from '../../components/stats/LeaderboardScopeTabs'
import LeaderboardCategoryPills from '../../components/stats/LeaderboardCategoryPills'
import LeaderboardTable from '../../components/stats/LeaderboardTable'
import UnclaimedStatsBanner from '../../components/stats/UnclaimedStatsBanner'
import ShareablePlayerCard from '../../components/stats/ShareablePlayerCard'
import { CATEGORIES } from '../../data/mockLeaderboard'
import { getLeaderboard, getPlayerProfile, getUnclaimedStats, claimStats, getScopeOptions } from '../../services/matchService'
import { useAuthStore } from '../../store/useAuthStore'

export default function KlasemenProfilPage() {
  const user = useAuthStore((s) => s.user)
  const [category, setCategory] = useState('scorer')
  const [scope, setScope] = useState('kota')
  const [scopeKey, setScopeKey] = useState('')
  const [board, setBoard] = useState({ key: null, rows: [] })
  const [profile, setProfile] = useState(null)
  const [ranks, setRanks] = useState({})
  const [unclaimed, setUnclaimed] = useState({ claimed: false, rows: [] })
  const [claiming, setClaiming] = useState(false)

  const options = useMemo(() => (scope === 'kota' ? [] : getScopeOptions(scope)), [scope])
  const activeKey = scope === 'kota' ? '' : (options.includes(scopeKey) ? scopeKey : options[0] || '')
  const boardKey = `${category}|${scope}|${activeKey}`

  useEffect(() => {
    let off = false
    getLeaderboard({ category, scope, scopeKey: activeKey }).then((rows) => { if (!off) setBoard({ key: boardKey, rows }) })
    return () => { off = true }
  }, [category, scope, activeKey, boardKey])

  useEffect(() => {
    let off = false
    getPlayerProfile(user.id).then((p) => { if (!off) setProfile(p) })
    getUnclaimedStats(user.phone).then((u) => { if (!off) setUnclaimed(u) })
    Promise.all(CATEGORIES.map((c) => getLeaderboard({ category: c.id, scope: 'kota' }))).then((all) => {
      if (off) return
      setRanks(Object.fromEntries(CATEGORIES.map((c, i) => [c.id, all[i].find((r) => r.id === user.id)?.rank || null])))
    })
    return () => { off = true }
  }, [user.id, user.phone])

  const onClaim = async () => {
    setClaiming(true)
    await claimStats(user.phone)
    setUnclaimed((u) => ({ ...u, claimed: true }))
    setClaiming(false)
  }

  const base = profile || { id: user.id, name: user.name, position: user.position || 'FLANK', gor: user.city, goals: 0, assists: 0, saves: 0, motm: 0, matches: 0 }
  const sum = (k) => unclaimed.rows.reduce((a, r) => a + r[k], 0)
  const me = unclaimed.claimed
    ? { ...base, goals: base.goals + sum('goals'), assists: base.assists + sum('assists'), saves: base.saves + sum('saves'), matches: base.matches + unclaimed.rows.length }
    : base
  const cat = CATEGORIES.find((c) => c.id === category)
  const loading = board.key !== boardKey

  return (
    <div className="flex flex-col gap-gutter-xl">
      <header className="flex flex-col gap-gutter-xs">
        <span className="font-mono text-label-md text-primary uppercase">[ KLASEMEN & PROFIL ]</span>
        <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface">PERINGKAT PEMAIN</h1>
      </header>

      <UnclaimedStatsBanner rows={unclaimed.rows} claimed={unclaimed.claimed} claiming={claiming} onClaim={onClaim} />

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_420px] gap-gutter-xl items-start">
        <div className="flex flex-col gap-gutter-md min-w-0">
          <LeaderboardScopeTabs scope={scope} onScope={setScope} options={options} scopeKey={activeKey} onScopeKey={setScopeKey} />
          <LeaderboardCategoryPills category={category} onCategory={setCategory} />
          <LeaderboardTable rows={loading ? [] : board.rows} loading={loading} meId={user.id} unit={cat.unit} />
        </div>
        <aside className="flex flex-col gap-gutter-sm xl:sticky xl:top-24">
          <h2 className="font-headline text-headline-md uppercase text-on-surface">KARTU PEMAINKU</h2>
          <ShareablePlayerCard player={me} ranks={ranks} />
        </aside>
      </div>
    </div>
  )
}