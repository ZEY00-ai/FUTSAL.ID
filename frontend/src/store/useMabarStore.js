import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { mockMabarSessions } from '../data/mockMabar'

const CLAIM_PREFIX = 'lapang_claim_'

export const saveClaimToken = (shortCode, token) => {
  try { localStorage.setItem(CLAIM_PREFIX + shortCode, token) } catch { /* abaikan */ }
}
export const readClaimToken = (shortCode) => {
  try { return localStorage.getItem(CLAIM_PREFIX + shortCode) } catch { return null }
}
export const countClaimTokens = () => {
  try {
    return Object.keys(localStorage).filter((k) => k.startsWith(CLAIM_PREFIX)).length
  } catch { return 0 }
}

const makeToken = () => 'ct_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36)

// Promosikan antrean pertama bila ada kursi kosong
const promoteWaitlist = (session) => {
  const confirmed = session.participants.filter((p) => p.status === 'confirmed').length
  let free = session.quota - confirmed
  const participants = session.participants.map((p) => {
    if (free > 0 && p.status === 'waiting') {
      free -= 1
      return { ...p, status: 'confirmed' }
    }
    return p
  })
  return { ...session, participants }
}

export const useMabarStore = create(
  persist(
    (set, get) => ({
      sessions: mockMabarSessions,

      getSession: (shortCode) => get().sessions.find((s) => s.shortCode === shortCode) || null,

      updateSession: (shortCode, updater) =>
        set({ sessions: get().sessions.map((s) => (s.shortCode === shortCode ? updater(s) : s)) }),

      createSession: (data) => {
        const shortCode = data.shortCode || Math.random().toString(36).slice(2, 8)
        const session = {
          shortCode,
          teamCount: 2,
          teams: null,
          participants: [],
          pricePerPerson: Math.ceil(data.totalCost / data.quota / 1000) * 1000,
          ...data,
        }
        set({ sessions: [session, ...get().sessions] })
        return session
      },

      // Zero-login: daftar cepat 30 detik. Penuh → otomatis Waiting List
      joinSession: (shortCode, { name, phone, position, skill }) => {
        const session = get().getSession(shortCode)
        if (!session) return { ok: false, message: 'Sesi mabar tidak ditemukan.' }
        const confirmed = session.participants.filter((p) => p.status === 'confirmed').length
        const status = confirmed < session.quota ? 'confirmed' : 'waiting'
        const token = makeToken()
        const participant = {
          id: 'p' + Date.now(),
          name, phone, position, skill: Number(skill) || 3,
          paid: false, proofName: null, status,
          claimToken: token, joinedAt: Date.now(),
        }
        get().updateSession(shortCode, (s) => ({ ...s, participants: [...s.participants, participant] }))
        saveClaimToken(shortCode, token)
        return { ok: true, participant, status }
      },

      submitProof: (shortCode, participantId, proofName) =>
        get().updateSession(shortCode, (s) => ({
          ...s,
          participants: s.participants.map((p) => (p.id === participantId ? { ...p, proofName, paid: true } : p)),
        })),

      // Host verifikasi / batalkan verifikasi pembayaran
      setPaid: (shortCode, participantId, paid) =>
        get().updateSession(shortCode, (s) => ({
          ...s,
          participants: s.participants.map((p) => (p.id === participantId ? { ...p, paid } : p)),
        })),

      // Peserta batal → antrean pertama naik otomatis
      cancelParticipant: (shortCode, participantId) =>
        get().updateSession(shortCode, (s) =>
          promoteWaitlist({ ...s, participants: s.participants.filter((p) => p.id !== participantId), teams: null }),
        ),

      setTeams: (shortCode, teams, teamCount) =>
        get().updateSession(shortCode, (s) => ({ ...s, teams, teamCount: teamCount || s.teamCount })),

      resetDemo: () => set({ sessions: mockMabarSessions }),
    }),
    { name: 'lapang-mabar' },
  ),
)