import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const LOCK_DURATION_MS = 10 * 60 * 1000

export const useBookingStore = create(
  persist(
    (set, get) => ({
      filters: { city: 'Kota Padang', date: null, floor: '' },
      lockedSlot: null, // { slot, venue, court }
      lockExpiresAt: null,
      tickets: [],

      setFilters: (patch) => set({ filters: { ...get().filters, ...patch } }),

      // Klik slot kosong → mulai timer kunci 10 menit
      lockSlot: ({ slot, venue, court }) =>
        set({ lockedSlot: { slot, venue, court }, lockExpiresAt: Date.now() + LOCK_DURATION_MS }),

      releaseLock: () => set({ lockedSlot: null, lockExpiresAt: null }),

      remainingMs: () => {
        const exp = get().lockExpiresAt
        return exp ? Math.max(0, exp - Date.now()) : 0
      },

      // Dipanggil setelah DP dibayar → simpan tiket & lepas kunci
      addTicket: (ticket) =>
        set({ tickets: [ticket, ...get().tickets], lockedSlot: null, lockExpiresAt: null }),

      clearTickets: () => set({ tickets: [] }),
    }),
    { name: 'lapang-booking' },
  ),
)