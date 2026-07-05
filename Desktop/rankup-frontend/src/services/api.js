import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Response interceptor for generic error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Check for unauthorized errors to clear storage
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('rankup_token');
      localStorage.removeItem('rankup_user');
      
      // Only redirect to login if we are not already on an authentication page
      const path = window.location.pathname;
      if (path !== '/login' && path !== '/admin-login' && path !== '/register') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
