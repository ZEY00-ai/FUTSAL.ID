import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { DEFAULT_SETTINGS, seedAudit, seedPartnerRequests, seedReports, seedUsers, seedVenues } from '../data/mockAdmin'
import { useMabarStore } from './useMabarStore'

const fresh = () => ({
  partnerRequests: seedPartnerRequests(),
  venues: seedVenues(),
  users: seedUsers(),
  reports: seedReports(),
  settings: { ...DEFAULT_SETTINGS },
  audit: seedAudit(),
})

// Semua aksi di sini nanti menjadi endpoint Laravel (/api/admin/...).
export const useAdminStore = create(
  persist(
    (set, get) => {
      const log = (action) => set({ audit: [{ id: 'a' + Date.now() + Math.random().toString(36).slice(2, 4), at: Date.now(), actor: 'Super Admin', action }, ...get().audit].slice(0, 100) })
      return {
        ...fresh(),

        // Dipanggil dari form Mitra GOR (halaman publik)
        addPartnerRequest: (f, ticket) => set({
          partnerRequests: [{
            id: 'pr' + Date.now(), ticket, venueName: f.name.toUpperCase(), ownerName: f.owner, phone: f.ownerWa,
            city: f.city, address: f.address, courts: Number(f.courts), floors: f.floors, date: new Date().toISOString().slice(0, 10), status: 'pending',
          }, ...get().partnerRequests],
        }),

        decidePartner: (id, status) => {
          const r = get().partnerRequests.find((x) => x.id === id)
          if (!r) return
          set({ partnerRequests: get().partnerRequests.map((x) => (x.id === id ? { ...x, status } : x)) })
          if (status === 'approved') {
            set({ venues: [...get().venues, { id: 'v-' + id, name: r.venueName, city: r.city, courts: r.courts, verified: false, active: true, monthlyBookings: 0, monthlyGmv: 0, commissionOverride: null }] })
          }
          log(`${status === 'approved' ? 'Menyetujui' : 'Menolak'} pengajuan mitra ${r.venueName}`)
        },

        patchVenue: (id, patch, note) => {
          const v = get().venues.find((x) => x.id === id)
          set({ venues: get().venues.map((x) => (x.id === id ? { ...x, ...patch } : x)) })
          if (v && note) log(`${note} ${v.name}`)
        },

        setUserStatus: (id, status) => {
          const u = get().users.find((x) => x.id === id)
          set({ users: get().users.map((x) => (x.id === id ? { ...x, status } : x)) })
          if (u) log(`${status === 'diblokir' ? 'Memblokir' : 'Mengaktifkan'} akun ${u.name}`)
        },

        resolveReport: (id, outcome) => {
          const r = get().reports.find((x) => x.id === id)
          if (!r) return
          set({ reports: get().reports.map((x) => (x.id === id ? { ...x, status: outcome } : x)) })
          if (outcome === 'removed' && r.type === 'MABAR') {
            useMabarStore.setState((s) => ({ sessions: s.sessions.filter((x) => x.shortCode !== r.targetKey) }))
          }
          log(`${outcome === 'removed' ? 'Menghapus' : 'Menolak laporan'} ${r.type.toLowerCase()} ${r.title}`)
        },

        saveSettings: (settings) => {
          set({ settings })
          log(`Menyimpan pengaturan platform (komisi ${settings.commissionRate}%, DP ${settings.dpPercent}%, kunci ${settings.lockMinutes} menit)`)
        },

        resetAdminDemo: () => set(fresh()),
      }
    },
    { name: 'lapang-admin' },
  ),
)