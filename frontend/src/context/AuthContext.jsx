import { createContext, useState, useContext } from 'react'
import { getUser } from '../services/authStorage'
import { login as loginUser, logout as logoutUser } from '../services/authService'

// Create a context for sharing authentication state.
export const AuthContext = createContext(null)

// Manage authentication state for the application.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getUser())

  // Authenticate the user and update React state.
  async function login(credentials) {
    const data = await loginUser(credentials)
    setUser(data.user)

    return data
  }

  // Log out the user and clear React authentication state.
  async function logout() {
    try {
      await logoutUser()
    } finally {
      setUser(null)
    }
  }

  const value = {
    user,
    setUser,
    isAuthenticated: Boolean(user),
    login,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

// Access authentication data from any component.
export function useAuth() {
  return useContext(AuthContext)
}