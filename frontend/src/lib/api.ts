import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const authAPI = {
  signup: (data: { name: string; email: string; password: string; role: string }) =>
    api.post('/auth/signup', data),
  
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  
  getMe: () =>
    api.get('/auth/me'),
}

export const itemsAPI = {
  getItems: (params?: {
    page?: number
    limit?: number
    search?: string
    category?: string
    status?: string
    priority?: string
    sortBy?: string
    sortOrder?: string
  }) => api.get('/items', { params }),

  getItem: (id: string) =>
    api.get(`/items/${id}`),

  createItem: (data: {
    title: string
    description: string
    category: string
    status?: string
    priority?: string
  }) => api.post('/items', data),

  updateItem: (id: string, data: {
    title?: string
    description?: string
    category?: string
    status?: string
    priority?: string
  }) => api.put(`/items/${id}`, data),

  deleteItem: (id: string) =>
    api.delete(`/items/${id}`),

  getStats: () =>
    api.get('/items/stats/summary'),

  // Admin endpoints
  getAllItems: (params?: {
    page?: number
    limit?: number
    search?: string
    category?: string
    status?: string
    priority?: string
  }) => api.get('/items/admin/all', { params }),

  getAdminStats: () =>
    api.get('/items/admin/stats/summary'),

  adminDeleteItem: (id: string) =>
    api.delete(`/items/admin/${id}`),
}
