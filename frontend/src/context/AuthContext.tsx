import { createContext, useState, useEffect, type ReactNode } from 'react'
import type { UserDTO, LoginInput, RegisterInput } from '@auth/shared'
import * as api from '../services/api'

interface AuthContextValue {
  user: UserDTO | null
  token: string | null
  isAuthenticated: boolean
  loading: boolean
  login: (data: LoginInput) => Promise<void>
  register: (data: RegisterInput) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserDTO | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('token')
    if (!saved) {
      setLoading(false)
      return
    }

    setToken(saved)

    api.getMe(saved).then((u) => {
      setUser(u)
      setLoading(false)
    }).catch(() => {
      localStorage.removeItem('token')
      setToken(null)
      setLoading(false)
    })
  }, [])

  function saveToken(newToken: string) {
    localStorage.setItem('token', newToken)
    setToken(newToken)
  }

  async function login(data: LoginInput) {
    const res = await api.login(data)
    saveToken(res.token)
    setUser(res.user)
  }

  async function register(data: RegisterInput) {
    const res = await api.register(data)
    saveToken(res.token)
    setUser(res.user)
  }

  function logout() {
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
