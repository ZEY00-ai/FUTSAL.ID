import { delay } from './_delay'
import { mockMabarSessions } from '../data/mockMabar'

// Nanti: GET /api/mabar/:shortCode
export const fetchSession = (shortCode) =>
  delay(mockMabarSessions.find((s) => s.shortCode === shortCode) || null)

/**
 * Balanced Team Shuffle:
 * 1. Kiper dibagi merata (round-robin) ke setiap tim.
 * 2. Pemain lain diurutkan skill menurun, lalu ditempatkan ke tim dengan jumlah pemain
 *    paling sedikit dan total skill terendah → bobot skill merata.
 */
export const balancedShuffle = (participants, teamCount = 2) => {
  const teams = Array.from({ length: teamCount }, (_, i) => ({
    id: `team-${i + 1}`,
    name: `TIM ${String.fromCharCode(65 + i)}`,
    players: [],
    totalSkill: 0,
  }))
  const jitter = () => Math.random() - 0.5
  const confirmed = participants.filter((p) => p.status === 'confirmed')
  const keepers = confirmed.filter((p) => p.position === 'KIPER').sort(() => jitter())
  const others = confirmed
    .filter((p) => p.position !== 'KIPER')
    .sort((a, b) => b.skill - a.skill || jitter())

  const place = (team, player) => {
    team.players.push(player)
    team.totalSkill += player.skill
  }
  keepers.forEach((k, i) => place(teams[i % teamCount], k))
  others.forEach((pl) => {
    const target = [...teams].sort(
      (a, b) => a.players.length - b.players.length || a.totalSkill - b.totalSkill,
    )[0]
    place(target, pl)
  })
  return teams
}

export const shuffleTeams = (participants, teamCount) =>
  delay(balancedShuffle(participants, teamCount), 500)

export const uploadPaymentProof = (file) =>
  delay({ ok: true, proofName: file?.name || 'bukti-transfer.jpg' }, 700)