import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE || 'http://localhost:8000';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 20000
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default {
  // Auth
  register: (data) => api.post('/api/v1/auth/register', data),
  login: (data) => api.post('/api/v1/auth/login', data),

  // Agents (admin)
  createAgent: (data) => api.post('/api/v1/agents', data),
  listAgents: () => api.get('/api/v1/agents'),
  getAgent: (id) => api.get(`/api/v1/agents/${id}`),
  updateAgent: (id, data) => api.put(`/api/v1/agents/${id}`, data),
  deleteAgent: (id) => api.delete(`/api/v1/agents/${id}`),

  // Uploads
  uploadFile: (formData) =>
    api.post('/api/v1/uploads', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),

  // Lists
  myAssignments: (page = 1, limit = 50) => api.get(`/api/v1/lists/me?page=${page}&limit=${limit}`),
  assignmentsByAgent: (agentId) => api.get(`/api/v1/lists/agent/${agentId}`),
  assignmentsByUpload: (uploadId) => api.get(`/api/v1/lists/upload/${uploadId}`)
};
