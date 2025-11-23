import axios from 'axios';

const api = axios.create({
  baseURL: 'https://attendanceapp-backend-server.onrender.com/api', // Your Backend URL
});

// Add a request interceptor to include the Token
api.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user && user.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

export default api;