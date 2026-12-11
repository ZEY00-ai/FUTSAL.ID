import { delay } from './_delay'
import { mockPlayers, mockUnclaimedStats, getRanking } from '../data/mockLeaderboard'

// Hasil pertandingan yang sudah divalidasi disimpan di localStorage (mock).
// Nanti diganti: GET /api/leaderboard dan POST /api/matches/:id/result di Laravel.
const KEY = 'lapang_applied_results'
const claimKey = (phone) => `lapang_claimed_${phone}`

const readApplied = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] }
}
const writeApplied = (v) => {
  try { localStorage.setItem(KEY, JSON.stringify(v)) } catch { /* abaikan */ }
}

export const getPlayersWithResults = () => {
  const map = new Map(mockPlayers.map((p) => [p.name, { ...p }]))
  readApplied().forEach((r) => {
    r.players.forEach((s) => {
      const cur = map.get(s.name) || {
        id: 'm-' + s.name.toLowerCase().replace(/\s+/g, '-'), name: s.name, position: s.position,
        city: 'Kota Padang', gor: 'GOR ARENA', group: 'LIGA SPARRING',
        goals: 0, assists: 0, saves: 0, motm: 0, matches: 0,
      }
      map.set(s.name, {
        ...cur, goals: cur.goals + s.goals, assists: cur.assists + s.assists,
        saves: cur.saves + s.saves, motm: cur.motm + s.motm, matches: cur.matches + 1,
      })
    })
  })
  return [...map.values()]
}

export const getScopeOptions = (scope) => {
  const key = scope === 'gor' ? 'gor' : 'group'
  return [...new Set(getPlayersWithResults().map((p) => p[key]))]
}

export const getLeaderboard = ({ category, scope, scopeKey }) =>
  delay(getRanking(getPlayersWithResults(), category, scope, scopeKey), 250)

export const getPlayerProfile = (userId) =>
  delay(getPlayersWithResults().find((p) => p.id === userId) || null)

export const getUnclaimedStats = (phone) => {
  let claimed = false
  try { claimed = localStorage.getItem(claimKey(phone)) === '1' } catch { /* abaikan */ }
  return delay({ claimed, rows: mockUnclaimedStats.filter((s) => s.phone === phone) })
}

export const claimStats = (phone) => {
  try { localStorage.setItem(claimKey(phone), '1') } catch { /* abaikan */ }
  return delay({ ok: true, phone }, 600)
}

// Nanti: POST /api/matches/:id/events (dipakai juga untuk flush antrean offline)
export const syncMatchEvents = (events) => delay({ ok: true, synced: events.length }, 500)

// Nanti: POST /api/matches/:id/result -> status VERIFIED -> masuk klasemen
export const submitMatchResult = (match) => {
  const applied = readApplied()
  if (applied.some((r) => r.matchId === match.id)) return delay({ ok: true, duplicate: true, matchId: match.id, status: 'VERIFIED' }, 300)
  const players = [...match.home.players, ...match.away.players].map((p) => ({
    name: p.name, position: p.position, goals: p.goals, assists: p.assists, saves: p.saves,
    motm: p.id === match.motmId ? 1 : 0,
  }))
  writeApplied([...applied, { matchId: match.id, players }])
  return delay({ ok: true, matchId: match.id, status: 'VERIFIED' }, 700)
}