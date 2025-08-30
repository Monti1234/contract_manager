import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { AuthUser, LoginRequest, RegisterRequest } from '@shared/types'
import { authApi } from '../services/api/authApi'
import toast from 'react-hot-toast'

interface AuthState {
  user: AuthUser | null
  accessToken: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (credentials: LoginRequest) => Promise<void>
  register: (userData: RegisterRequest) => Promise<void>
  logout: () => void
  refreshAccessToken: () => Promise<void>
  updateProfile: (profile: Partial<AuthUser>) => void
  checkAuth: () => Promise<void>
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: true,

      login: async (credentials: LoginRequest) => {
        try {
          const response = await authApi.login(credentials)
          
          set({
            user: response.user,
            accessToken: response.accessToken,
            refreshToken: response.refreshToken,
            isAuthenticated: true,
            isLoading: false
          })

          toast.success('Login successful!')
        } catch (error: any) {
          toast.error(error.response?.data?.message || 'Login failed')
          throw error
        }
      },

      register: async (userData: RegisterRequest) => {
        try {
          const response = await authApi.register(userData)
          
          set({
            user: response.user,
            accessToken: response.accessToken,
            refreshToken: response.refreshToken,
            isAuthenticated: true,
            isLoading: false
          })

          toast.success('Registration successful!')
        } catch (error: any) {
          toast.error(error.response?.data?.message || 'Registration failed')
          throw error
        }
      },

      logout: () => {
        const { refreshToken } = get()
        
        // Call logout API if refresh token exists
        if (refreshToken) {
          authApi.logout(refreshToken).catch(() => {
            // Ignore logout API errors
          })
        }

        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
          isLoading: false
        })

        toast.success('Logged out successfully')
      },

      refreshAccessToken: async () => {
        try {
          const { refreshToken } = get()
          
          if (!refreshToken) {
            throw new Error('No refresh token available')
          }

          const response = await authApi.refreshToken(refreshToken)
          
          set({
            accessToken: response.accessToken,
            isLoading: false
          })
        } catch (error) {
          // If refresh fails, logout user
          get().logout()
          throw error
        }
      },

      updateProfile: (profile: Partial<AuthUser>) => {
        set(state => ({
          user: state.user ? { ...state.user, ...profile } : null
        }))
      },

      checkAuth: async () => {
        try {
          const { accessToken, refreshToken } = get()
          
          if (!accessToken || !refreshToken) {
            set({ isLoading: false })
            return
          }

          // Try to get current user profile
          const profile = await authApi.getProfile()
          
          set({
            user: profile,
            isAuthenticated: true,
            isLoading: false
          })
        } catch (error) {
          // Try to refresh token
          try {
            await get().refreshAccessToken()
            const profile = await authApi.getProfile()
            
            set({
              user: profile,
              isAuthenticated: true,
              isLoading: false
            })
          } catch (refreshError) {
            // Both failed, logout
            get().logout()
          }
        }
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        user: state.user
      })
    }
  )
)

// Check authentication on app start
useAuthStore.getState().checkAuth()