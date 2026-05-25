// services/api.js
// Central Axios instance — all API calls go through here
// It automatically adds the JWT token to every request header

import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || '/api',
});

// Before every request, attach the token from localStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('swiftToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// If token expires (401), clear storage and redirect to login
api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('swiftToken');
      localStorage.removeItem('swiftUser');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
