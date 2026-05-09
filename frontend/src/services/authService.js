import axios from 'axios';

const API_URL = import.meta.env.VITE_API_AUTH_URL || 'http://localhost:8085/api/auth';

const authApi = axios.create({
  baseURL: API_URL,
  timeout: 5000,
  headers: { 'Content-Type': 'application/json' }
});

authApi.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(error.response?.data || error.message)
);

export const authService = {
  login: (username, password) => authApi.post('/login', { username, password }),
  register: (username, password, fullName, email) => authApi.post('/register', { username, password, fullName, email }),
};
