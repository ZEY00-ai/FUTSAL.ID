import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { normalizePhone } from '../utils/format'

export const ROLES = { PLAYER: 'player', OWNER: 'gor_owner', CASHIER: 'gor_cashier', SUPER_ADMIN: 'super_admin' }
export const DEMO_OTP = '123456'

export const roleHome = (role) => {
  if (role === ROLES.SUPER_ADMIN) return '/admin'
  return role === ROLES.OWNER || role === ROLES.CASHIER ? '/gor' : '/app/booking'
}

const demoUsers = {
  [ROLES.PLAYER]: { id: 'u-raka', name: 'Raka Pratama', phone: '6281234567890', city: 'Kota Padang', position: 'FLANK', role: ROLES.PLAYER },
  [ROLES.OWNER]: { id: 'u-owner', name: 'Hendra Saputra', phone: '6281388880001', city: 'Kota Padang', position: null, role: ROLES.OWNER, venueName: 'GOR ARENA' },
  [ROLES.SUPER_ADMIN]: { id: 'u-admin', name: 'Super Admin', phone: '6281300000001', city: 'Kota Padang', position: null, role: ROLES.SUPER_ADMIN },
  [ROLES.CASHIER]: { id: 'u-kasir', name: 'Sari Kasir', phone: '6281388880002', city: 'Kota Padang', position: null, role: ROLES.CASHIER, venueName: 'GOR ARENA' },
}

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      pendingProfile: null,

      isAuthenticated: () => !!get().user,

      // Tahap 1 OTP: simulasi kirim WhatsApp (nanti POST /api/auth/otp)
      requestOtp: (profile) => {
        set({ pendingProfile: { ...profile, phone: normalizePhone(profile.phone) } })
        return Promise.resolve({ ok: true })
      },

      verifyOtp: (code) => {
        if (code !== DEMO_OTP) return { ok: false, message: 'Kode OTP salah. Gunakan kode demo 123456.' }
        const p = get().pendingProfile || {}
        const user = {
          id: 'u-' + (p.phone || Date.now()),
          name: p.name || 'Pemain Baru',
          phone: p.phone,
          city: p.city || 'Kota Padang',
          position: p.position || null,
          role: ROLES.PLAYER,
        }
        set({ user, pendingProfile: null })
        return { ok: true, user }
      },

      loginDemo: (role) => {
        const user = demoUsers[role]
        set({ user })
        return user
      },

      // Toggle simulasi peran GOR (Owner <-> Kasir) tanpa logout
      switchGorRole: (role) => {
        const user = demoUsers[role]
        if (user) set({ user })
      },

      logout: () => set({ user: null, pendingProfile: null }),
    }),
    { name: 'lapang-auth', partialize: (s) => ({ user: s.user }) },
  ),
)