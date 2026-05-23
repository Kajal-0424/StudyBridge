import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Point to local backend
  timeout: 10000,
});

// Interceptor to add auth token
api.interceptors.request.use((config) => {
  const userStr = localStorage.getItem('studybridge_user');
  if (userStr) {
    const user = JSON.parse(userStr);
    if (user.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
  }
  return config;
});

export default api;
