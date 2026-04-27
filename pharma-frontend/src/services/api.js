import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api', // Fallback to local
});

api.interceptors.request.use(
  (config) => {
    // Attach Firebase Auth token here in real scenario
    const token = localStorage.getItem('token');
    if (token) {
       config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
