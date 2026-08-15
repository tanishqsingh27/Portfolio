import axios from 'axios';
import API_BASE from '../utils/helpers';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && window.location.pathname.startsWith('/admin') && !window.location.pathname.includes('/login')) {
      sessionStorage.removeItem('token');
      sessionStorage.removeItem('adminName');
      sessionStorage.removeItem('adminRole');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

export default api;

// Public APIs
export const getProjects = () => api.get('/api/projects');
export const getProject = (id) => api.get(`/api/projects/${id}`);
export const getSkills = () => api.get('/api/skills');
export const getAchievements = () => api.get('/api/achievements');
export const getEducation = () => api.get('/api/education');
export const getSocialLinks = () => api.get('/api/social-links');
export const getAbout = () => api.get('/api/about');
export const getResume = () => api.get('/api/resume');
export const sendMessage = (data) => api.post('/api/messages', data);

// Auth
export const login = (data) => api.post('/api/auth/login', data);

// Admin APIs
export const getDashboardStats = () => api.get('/api/admin/dashboard');
export const createProject = (data) => api.post('/api/admin/projects', data);
export const updateProject = (id, data) => api.put(`/api/admin/projects/${id}`, data);
export const deleteProject = (id) => api.delete(`/api/admin/projects/${id}`);
export const uploadProjectImage = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return api.post('/api/admin/projects/upload-image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const createSkill = (data) => api.post('/api/admin/skills', data);
export const updateSkill = (id, data) => api.put(`/api/admin/skills/${id}`, data);
export const deleteSkill = (id) => api.delete(`/api/admin/skills/${id}`);

export const createAchievement = (data) => api.post('/api/admin/achievements', data);
export const updateAchievement = (id, data) => api.put(`/api/admin/achievements/${id}`, data);
export const deleteAchievement = (id) => api.delete(`/api/admin/achievements/${id}`);

export const createEducation = (data) => api.post('/api/admin/education', data);
export const updateEducation = (id, data) => api.put(`/api/admin/education/${id}`, data);
export const deleteEducation = (id) => api.delete(`/api/admin/education/${id}`);

export const createSocialLink = (data) => api.post('/api/admin/social-links', data);
export const updateSocialLink = (id, data) => api.put(`/api/admin/social-links/${id}`, data);
export const deleteSocialLink = (id) => api.delete(`/api/admin/social-links/${id}`);

export const updateAbout = (data) => api.put('/api/admin/about', data);
export const uploadResume = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return api.post('/api/admin/resume', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const deleteResume = () => api.delete('/api/admin/resume');

export const getMessages = () => api.get('/api/admin/messages');
export const markMessageRead = (id, read = true) => api.put(`/api/admin/messages/${id}/read`, { read });
export const deleteMessage = (id) => api.delete(`/api/admin/messages/${id}`);
