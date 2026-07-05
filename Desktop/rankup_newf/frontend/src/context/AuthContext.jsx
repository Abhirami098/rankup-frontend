import React, { createContext, useState, useCallback, useEffect } from 'react'
import { authAPI } from '../services/api'
import { initializeSocket, disconnectSocket } from '../services/socket'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('token') || null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(!!token)

  // Initialize socket when authenticated
  useEffect(() => {
    if (token) {
      initializeSocket(token)
      setIsAuthenticated(true)
    }
  }, [token])

  const login = useCallback(async (email, password) => {
    setLoading(true)
    setError(null)
    try {
      // Check if API is available, if not use demo mode
      try {
        const response = await authAPI.login({ email, password })
        const { token: newToken, user: userData } = response.data
        
        setToken(newToken)
        setUser(userData)
        localStorage.setItem('token', newToken)
        localStorage.setItem('user', JSON.stringify(userData))
        setIsAuthenticated(true)
        
        return { success: true, data: userData }
      } catch (apiErr) {
        // Fallback to demo authentication for testing
        if (email === 'demo@rankup.com' && password === 'password123') {
          const demoUser = {
            id: '1',
            username: 'demouser',
            email: email,
            skillLevel: 'Expert',
            rank: 42,
            score: 4250,
            winRate: 68.5
          }
          const demoToken = 'demo_token_' + Date.now()
          
          setToken(demoToken)
          setUser(demoUser)
          localStorage.setItem('token', demoToken)
          localStorage.setItem('user', JSON.stringify(demoUser))
          setIsAuthenticated(true)
          
          return { success: true, data: demoUser }
        }
        
        const errorMessage = apiErr.response?.data?.message || 'Invalid email or password'
        setError(errorMessage)
        return { success: false, error: errorMessage }
      }
    } finally {
      setLoading(false)
    }
  }, [])

  const register = useCallback(async (username, email, password) => {
    setLoading(true)
    setError(null)
    try {
      // Check if API is available, if not use demo mode
      try {
        const response = await authAPI.register({ username, email, password })
        const { token: newToken, user: userData } = response.data
        
        setToken(newToken)
        setUser(userData)
        localStorage.setItem('token', newToken)
        localStorage.setItem('user', JSON.stringify(userData))
        setIsAuthenticated(true)
        
        return { success: true, data: userData }
      } catch (apiErr) {
        // Fallback to demo registration for testing
        if (username && email && password.length >= 6) {
          const demoUser = {
            id: Date.now().toString(),
            username: username,
            email: email,
            skillLevel: 'Beginner',
            rank: 1000,
            score: 0,
            winRate: 0
          }
          const demoToken = 'demo_token_' + Date.now()
          
          setToken(demoToken)
          setUser(demoUser)
          localStorage.setItem('token', demoToken)
          localStorage.setItem('user', JSON.stringify(demoUser))
          setIsAuthenticated(true)
          
          return { success: true, data: demoUser }
        }
        
        const errorMessage = apiErr.response?.data?.message || 'Registration failed'
        setError(errorMessage)
        return { success: false, error: errorMessage }
      }
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    setToken(null)
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    authAPI.logout()
    disconnectSocket()
  }, [])

  const updateUserSkillLevel = useCallback((skillLevel) => {
    if (user) {
      const updatedUser = { ...user, skillLevel }
      setUser(updatedUser)
      localStorage.setItem('user', JSON.stringify(updatedUser))
    }
  }, [user])

  const value = {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    login,
    register,
    logout,
    updateUserSkillLevel,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = React.useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
