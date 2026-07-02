import axios from "axios";
import { getStoredToken } from "./authService";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://sms-express-app-1-production-a843.up.railway.app/api";
const API_URL = `${API_BASE_URL}/stories`;

const getAuthHeaders = () => {
  const token = getStoredToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const createStory = async (story) => {
  const response = await axios.post(API_URL, story, { headers: getAuthHeaders() });
  return response.data;
};

export const getStories = async () => {
  const response = await axios.get(API_URL, { headers: getAuthHeaders() });
  return response.data;
};

export const getStoryById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`, { headers: getAuthHeaders() });
  return response.data;
};

export const updateStory = async (id, story) => {
  const response = await axios.put(`${API_URL}/${id}`, story, { headers: getAuthHeaders() });
  return response.data;
};

export const deleteStory = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`, { headers: getAuthHeaders() });
  return response.data;
};

