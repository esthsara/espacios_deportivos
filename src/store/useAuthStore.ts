/*import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  username: string
  roles: string[]
  token: string
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLocked: boolean
  login: (user: User) => void
  logout: () => void
  lockScreen: () => void
  unlockScreen: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLocked: false,
      login: (user) => set({ user, isAuthenticated: true, isLocked: false }),
      logout: () => set({ user: null, isAuthenticated: false, isLocked: false }),
      lockScreen: () => set({ isLocked: true }),
      unlockScreen: () => set({ isLocked: false }),
    }),
    { name: 'auth-storage' } // se guarda en localStorage
  )
)*/
