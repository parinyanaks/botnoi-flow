import axios from 'axios'
import { Task } from '@/types/card'
import { User, AuthResponse, LoginDto, RegisterDto } from '@/types/auth'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const authService = {
  // Register
  register: async (email: string, name: string, password: string): Promise<AuthResponse> => {
    const response = await api.post('/api/auth/register', {
      email,
      name,
      password
    } as RegisterDto)
    return response.data
  },

  // Login
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post('/api/auth/login', {
      email,
      password
    } as LoginDto)
    return response.data
  },

  // Validate token
  validateToken: async (token: string): Promise<User> => {
    const response = await api.post('/api/auth/validate-token', {}, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    return response.data
  },

  // Get current user
  getMe: async (): Promise<User> => {
    const response = await api.get('/api/auth/me')
    return response.data
  },

  // Logout
  logout: async (): Promise<void> => {
    await api.post('/api/auth/logout')
  }
}

export const taskService = {
  // Get all tasks
  getTasks: async (): Promise<Task[]> => {
    const response = await api.get('/api/tasks')
    return response.data
  },

  // Get task by ID
  getTaskById: async (id: number): Promise<Task> => {
    const response = await api.get(`/api/tasks/${id}`)
    return response.data
  },

  // Create new task
  createTask: async (task: Omit<Task, 'id'>): Promise<Task> => {
    const response = await api.post('/api/tasks', task)
    return response.data
  },

  // Update task
  updateTask: async (id: number, task: Partial<Task>): Promise<Task> => {
    const response = await api.put(`/api/tasks/${id}`, task)
    return response.data
  },

  // Delete task
  deleteTask: async (id: number): Promise<void> => {
    await api.delete(`/api/tasks/${id}`)
  },

  // Get tasks by status
  getTasksByStatus: async (status: string): Promise<Task[]> => {
    const response = await api.get(`/api/tasks/status/${status}`)
    return response.data
  },
}

export default api
