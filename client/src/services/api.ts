import axios from "axios";

/**
 * Axios instance pointing to your backend API
 */
const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

/**
 * Project type (works for MongoDB + old in-memory data)
 */
export interface Project {
  _id?: string;      // MongoDB id
  id?: number;       // fallback (old in-memory)
  title: string;
  role: string;
  company: string;
  period: string;
  techStack: string[];
  summary: string;
}

/**
 * Experience type (still coming from in-memory for now)
 */
export interface Experience {
  id: number;
  company: string;
  role: string;
  period: string;
  location: string;
  techStack: string[];
  highlights: string[];
}

/**
 * Fetch projects from backend (MongoDB)
 */
export const fetchProjects = async (): Promise<Project[]> => {
  const res = await api.get<Project[]>("/projects");
  return res.data;
};

/**
 * Fetch experience from backend
 */
export const fetchExperience = async (): Promise<Experience[]> => {
  const res = await api.get<Experience[]>("/experience");
  return res.data;
};

export default api;
