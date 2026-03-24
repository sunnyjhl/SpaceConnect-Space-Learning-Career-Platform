import axios from 'axios'
import { mockCourses, mockPosts, mockJobs } from '../data/mockData'

// Check if running as static file (no server)
const isDemoMode = !window.location.origin.includes('localhost:3000') && !window.location.origin.includes('127.0.0.1:3000')

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

// Mock responses for demo mode
const mockGet = async (endpoint) => {
  await new Promise(resolve => setTimeout(resolve, 800)) // Simulate network
  switch (endpoint) {
    case '/courses':
      return { data: mockCourses }
    case '/posts':
      return { data: mockPosts }
    case '/jobs':
      return { data: mockJobs }
    case '/auth/profile':
      return { data: { name: localStorage.getItem('demoUser') || 'Demo User', profilePic: 'https://ui-avatars.com/api/?name=Demo&background=6366f1&color=fff' } }
    default:
      throw new Error('Not found')
  }
}

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401 && !isDemoMode) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    // Fallback to mock for failed requests in demo mode
    if (isDemoMode && error.code === 'ERR_NETWORK') {
      const endpoint = error.config?.url
      if (endpoint?.startsWith('/api/')) {
        return mockGet(endpoint)
      }
    }
    return Promise.reject(error)
  }
)

export default api

