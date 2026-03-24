import React, { createContext, useReducer, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-hot-toast'

const API_URL = '/api/auth'

const initialState = {
  user: null,
  token: localStorage.getItem('token') || null,
  loading: true
}

const authReducer = (state, action) => {
  switch (action.type) {
    case 'AUTH_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        loading: false
      }
    case 'AUTH_LOGOUT':
      return {
        ...state,
        user: null,
        token: null,
        loading: false
      }
    case 'LOADING':
      return {
        ...state,
        loading: true
      }
    case 'AUTH_ERROR':
      return {
        ...state,
        loading: false
      }
    default:
      return state
  }
}

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState)

  // Axios interceptor for token
  useEffect(() => {
    const interceptor = axios.interceptors.request.use((config) => {
      if (state.token) {
        config.headers.Authorization = `Bearer ${state.token}`
      }
      return config
    })

    return () => axios.interceptors.request.eject(interceptor)
  }, [state.token])

  // Check auth on app start
  useEffect(() => {
    const loadUser = async () => {
      try {
        dispatch({ type: 'LOADING' })
        const token = localStorage.getItem('token')
        if (token) {
          const res = await axios.get(`${API_URL}/profile`)
          dispatch({ type: 'AUTH_SUCCESS', payload: { user: res.data, token } })
        } else {
          dispatch({ type: 'AUTH_ERROR' })
        }
      } catch (error) {
        localStorage.removeItem('token')
        dispatch({ type: 'AUTH_ERROR' })
      }
    }

    loadUser()
  }, [])

  const login = async (email, password) => {
    try {
      dispatch({ type: 'LOADING' })
      const res = await axios.post(`${API_URL}/login`, { email, password })
      localStorage.setItem('token', res.data.token)
      dispatch({ type: 'AUTH_SUCCESS', payload: res.data })
      toast.success('Welcome back!')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed')
      dispatch({ type: 'AUTH_ERROR' })
    }
  }

  const register = async (name, email, password) => {
    try {
      dispatch({ type: 'LOADING' })
      const res = await axios.post(`${API_URL}/register`, { name, email, password })
      localStorage.setItem('token', res.data.token)
      dispatch({ type: 'AUTH_SUCCESS', payload: res.data })
      toast.success('Account created!')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed')
      dispatch({ type: 'AUTH_ERROR' })
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    dispatch({ type: 'AUTH_LOGOUT' })
    toast.success('Logged out')
  }

  const value = {
    user: state.user,
    token: state.token,
    loading: state.loading,
    login,
    register,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider

