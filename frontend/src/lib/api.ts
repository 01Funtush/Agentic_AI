import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export interface LoginRequest {
  email: string
  password: string
}

export interface TokenResponse {
  access_token: string
  token_type: string
}

export interface StudentRisk {
  student_id: string
  probability: number
  label: string
  as_of_date: string
  model_version: string
  explanations: Record<string, number>
}

export interface Intervention {
  id: string
  student_id: string
  subject: string
  body: string
  status: string
  created_at: string
}

export const authApi = {
  login: (data: LoginRequest) => api.post<TokenResponse>('/login', data),
}

export const studentsApi = {
  getRisk: (studentId: string) => api.get<StudentRisk>(`/students/${studentId}/risk`),
}

export const interventionsApi = {
  create: (data: Omit<Intervention, 'id' | 'status' | 'created_at'>) => 
    api.post<Intervention>('/interventions', data),
}

export const predictApi = {
  run: () => api.post('/predict/run'),
}

export const ingestApi = {
  events: () => api.post('/ingest/events'),
}

export const feedbackApi = {
  submit: (data: { intervention_id: string; outcome: string; notes?: string }) =>
    api.post('/feedback', data),
}

export default api
