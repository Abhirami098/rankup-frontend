import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Auth APIs
export const authAPI = {
  login: (credentials) => apiClient.post('/auth/login', credentials),
  register: (userData) => apiClient.post('/auth/register', userData),
  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  },
}

// User APIs
export const userAPI = {
  getProfile: () => apiClient.get('/users/profile'),
  updateProfile: (userData) => apiClient.put('/users/profile', userData),
  getLeaderboard: (limit = 10) => apiClient.get(`/users/leaderboard?limit=${limit}`),
  getUserStats: (userId) => apiClient.get(`/users/${userId}/stats`),
  getDuelHistory: (userId) => apiClient.get(`/users/${userId}/duels`),
}

// Duel APIs
export const duelAPI = {
  joinQueue: () => apiClient.post('/duels/queue/join'),
  leaveQueue: () => apiClient.post('/duels/queue/leave'),
  getDuelRoom: (duelId) => apiClient.get(`/duels/${duelId}`),
  submitAnswer: (duelId, data) => apiClient.post(`/duels/${duelId}/answer`, data),
  completeDuel: (duelId, result) => apiClient.post(`/duels/${duelId}/complete`, result),
}

// Question APIs
export const questionAPI = {
  getQuestions: (category, limit = 10) => 
    apiClient.get(`/questions?category=${category}&limit=${limit}`),
  getQuestion: (questionId) => apiClient.get(`/questions/${questionId}`),
}

// Visualization APIs
export const visualizationAPI = {
  getVisualizations: () => apiClient.get('/visualizations'),
  getVisualization: (id) => apiClient.get(`/visualizations/${id}`),
}

// Admin APIs
export const adminAPI = {
  getUsers: (page = 1, limit = 10) => 
    apiClient.get(`/admin/users?page=${page}&limit=${limit}`),
  updateUser: (userId, userData) => 
    apiClient.put(`/admin/users/${userId}`, userData),
  deleteUser: (userId) => 
    apiClient.delete(`/admin/users/${userId}`),
  
  getQuestions: (page = 1, limit = 10) => 
    apiClient.get(`/admin/questions?page=${page}&limit=${limit}`),
  createQuestion: (questionData) => 
    apiClient.post('/admin/questions', questionData),
  updateQuestion: (questionId, questionData) => 
    apiClient.put(`/admin/questions/${questionId}`, questionData),
  deleteQuestion: (questionId) => 
    apiClient.delete(`/admin/questions/${questionId}`),
  
  getDuels: (page = 1, limit = 10) => 
    apiClient.get(`/admin/duels?page=${page}&limit=${limit}`),
  
  getVisualizations: (page = 1, limit = 10) => 
    apiClient.get(`/admin/visualizations?page=${page}&limit=${limit}`),
  createVisualization: (vizData) => 
    apiClient.post('/admin/visualizations', vizData),
  updateVisualization: (vizId, vizData) => 
    apiClient.put(`/admin/visualizations/${vizId}`, vizData),
  deleteVisualization: (vizId) => 
    apiClient.delete(`/admin/visualizations/${vizId}`),
}

// Skill Assessment APIs
export const skillAssessmentAPI = {
  submitAssessment: (score, maxScore, skillLevel) => 
    apiClient.post('/skill-assessment/submit', { score, maxScore, skillLevel }),
  getAssessmentHistory: () => 
    apiClient.get('/skill-assessment/history'),
}

export default apiClient
