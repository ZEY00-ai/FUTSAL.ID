import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const HALF_SECONDS = 20 * 60
export const FOUL_ALERT_AT = 5

const initialPlayers = (side) =>
  ['Raka Pratama', 'Dimas Saputra', 'Fajar Nugroho', 'Bagas Kencana', 'Ilham Maulana'].map((name, i) => ({
    id: `${side}-${i + 1}`, name: side === 'home' ? name : name.split(' ').reverse().join(' '),
    position: i === 1 ? 'KIPER' : ['FLANK', 'KIPER', 'PIVOT', 'ANCHOR', 'FLANK'][i],
    goals: 0, assists: 0, saves: 0, fouls: 0,
  }))

const freshMatch = () => ({
  id: 'm-' + Date.now(),
  venueName: 'GOR ARENA • LAPANGAN 1',
  period: 1,
  clock: HALF_SECONDS, // hitung mundur
  running: false,
  home: { name: 'GARUDA MUDA FC', score: 0, fouls: 0, players: initialPlayers('home') },
  away: { name: 'BUKIT BARISAN FC', score: 0, fouls: 0, players: initialPlayers('away') },
  events: [],
  motmId: null,
  finalized: false,
})

export const useScoreboardStore = create(
  persist(
    (set, get) => ({
      match: freshMatch(),
      offlineQueue: [], // event yang belum tersinkron ke server

      newMatch: () => set({ match: freshMatch(), offlineQueue: [] }),

      toggleClock: () => set({ match: { ...get().match, running: !get().match.running } }),

      tick: () => {
        const m = get().match
        if (!m.running) return
        if (m.clock <= 1) set({ match: { ...m, clock: 0, running: false } })
        else set({ match: { ...m, clock: m.clock - 1 } })
      },

      nextPeriod: () => {
        const m = get().match
        if (m.period >= 2) return
        set({ match: { ...m, period: 2, clock: HALF_SECONDS, running: false, home: { ...m.home, fouls: 0 }, away: { ...m.away, fouls: 0 } } })
      },

      // Helper internal: catat event + masukkan ke antrean offline
      _log: (type, side, playerId, extra = {}) => {
        const m = get().match
        const evt = { id: 'e' + Date.now() + Math.random().toString(36).slice(2, 5), type, side, playerId, period: m.period, clock: m.clock, at: Date.now(), ...extra }
        set({ match: { ...get().match, events: [evt, ...get().match.events] }, offlineQueue: [...get().offlineQueue, evt] })
      },

      _patchPlayer: (side, playerId, patch) => {
        const m = get().match
        const players = m[side].players.map((p) => (p.id === playerId ? { ...p, ...patch(p) } : p))
        set({ match: { ...m, [side]: { ...m[side], players } } })
      },

      addGoal: (side, scorerId, assistId = null) => {
        const { _patchPlayer, _log } = get()
        _patchPlayer(side, scorerId, (p) => ({ goals: p.goals + 1 }))
        if (assistId) _patchPlayer(side, assistId, (p) => ({ assists: p.assists + 1 }))
        const m = get().match
        set({ match: { ...m, [side]: { ...m[side], score: m[side].score + 1 } } })
        _log('GOAL', side, scorerId, { assistId })
      },

      addSave: (side, playerId) => {
        get()._patchPlayer(side, playerId, (p) => ({ saves: p.saves + 1 }))
        get()._log('SAVE', side, playerId)
      },

      addFoul: (side, playerId) => {
        get()._patchPlayer(side, playerId, (p) => ({ fouls: p.fouls + 1 }))
        const m = get().match
        set({ match: { ...m, [side]: { ...m[side], fouls: m[side].fouls + 1 } } })
        get()._log('FOUL', side, playerId)
      },

      undoLast: () => {
        const m = get().match
        const last = m.events[0]
        if (!last) return
        const { _patchPlayer } = get()
        if (last.type === 'GOAL') {
          _patchPlayer(last.side, last.playerId, (p) => ({ goals: Math.max(0, p.goals - 1) }))
          if (last.assistId) _patchPlayer(last.side, last.assistId, (p) => ({ assists: Math.max(0, p.assists - 1) }))
        }
        if (last.type === 'SAVE') _patchPlayer(last.side, last.playerId, (p) => ({ saves: Math.max(0, p.saves - 1) }))
        if (last.type === 'FOUL') _patchPlayer(last.side, last.playerId, (p) => ({ fouls: Math.max(0, p.fouls - 1) }))
        const cur = get().match
        const side = { ...cur[last.side] }
        if (last.type === 'GOAL') side.score = Math.max(0, side.score - 1)
        if (last.type === 'FOUL') side.fouls = Math.max(0, side.fouls - 1)
        set({
          match: { ...cur, [last.side]: { ...side, players: cur[last.side].players }, events: cur.events.slice(1) },
          offlineQueue: get().offlineQueue.filter((e) => e.id !== last.id),
        })
      },

      setMotm: (playerId) => set({ match: { ...get().match, motmId: playerId } }),

      clearQueue: () => set({ offlineQueue: [] }),

      finalize: () => set({ match: { ...get().match, running: false, finalized: true } }),
    }),
    { name: 'lapang-scoreboard' },
  ),
)