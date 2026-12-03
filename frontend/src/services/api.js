import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Fetch all projects from MongoDB via Express API.
 */
export const fetchProjects = async () => {
  const response = await apiClient.get('/projects');
  return response.data;
};

/**
 * Fetch a single project by MongoDB ID or slug.
 */
export const fetchProjectById = async (idOrSlug) => {
  const response = await apiClient.get(`/projects/${encodeURIComponent(idOrSlug)}`);
  return response.data;
};

/**
 * Fetch categorized technical skills from MongoDB via Express API.
 */
export const fetchSkills = async () => {
  const response = await apiClient.get('/skills');
  return response.data;
};

/**
 * Fetch experience and leadership timeline from MongoDB via Express API.
 */
export const fetchExperience = async () => {
  const response = await apiClient.get('/experience');
  return response.data;
};

/**
 * Submit a contact message to POST /api/contact.
 */
export const submitContactForm = async (payload) => {
  const response = await apiClient.post('/contact', payload);
  return response.data;
};
