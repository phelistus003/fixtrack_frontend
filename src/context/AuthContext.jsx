
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

import {
  loginUser,
  getUserProfile,
  logoutUser,
} from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(
    () => Boolean(localStorage.getItem('access_token'))
  )

  useEffect(() => {
    const restoreSession = async () => {
      if (!localStorage.getItem('access_token')) {
        setLoading(false)
        return
      }

      try {
        const profile = await getUserProfile()
        setUser(profile)
      } catch {
        logoutUser()
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    restoreSession()
  }, [])

  const login = async (username, password) => {
    setLoading(true)

    try {
      await loginUser(username, password)
      const profile = await getUserProfile()
      setUser(profile)
      return profile
    } catch (error) {
      logoutUser()
      throw error
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    logoutUser()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
