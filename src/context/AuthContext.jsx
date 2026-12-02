import { createContext, useContext, useEffect, useState } from 'react'
import { loginRequest, registerRequest } from '../api/auth'

const AuthContext = createContext(null)

function readStoredUser() {
  try {
    return JSON.parse(localStorage.getItem('jcr_user') || 'null')
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('jcr_token'))
  const [user, setUser] = useState(() => readStoredUser())

  useEffect(() => {
    const handleUnauthorized = () => {
      setToken(null)
      setUser(null)
    }
    window.addEventListener('jcr:unauthorized', handleUnauthorized)
    return () => window.removeEventListener('jcr:unauthorized', handleUnauthorized)
  }, [])

  const saveSession = (data) => {
    localStorage.setItem('jcr_token', data.token)
    localStorage.setItem('jcr_user', JSON.stringify(data.user))
    setToken(data.token)
    setUser(data.user)
    return data.user
  }

  const login = async (email, password) => {
    const data = await loginRequest({ email: email.trim(), password })
    return saveSession(data)
  }

  const register = async (name, email, password) => {
    const data = await registerRequest({ name: name.trim(), email: email.trim(), password })
    return saveSession(data)
  }

  const logout = () => {
    localStorage.removeItem('jcr_token')
    localStorage.removeItem('jcr_user')
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ token, user, isAuthenticated: Boolean(token && user), login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    return { token: null, user: null, isAuthenticated: false, login: async () => {}, register: async () => {}, logout: () => {} }
  }
  return ctx
}
