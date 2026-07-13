import axios from "axios";
import type { Analytics, EventLog, Project, Simulation, User } from "../types/acwa";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

export const api = axios.create({
  baseURL: `${API_URL}/api/v1`,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("acwa_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export async function login(email: string, password: string): Promise<string> {
  const data = new URLSearchParams();
  data.set("username", email);
  data.set("password", password);
  const response = await api.post<{ access_token: string }>("/auth/login", data);
  localStorage.setItem("acwa_token", response.data.access_token);
  return response.data.access_token;
}

export async function me(): Promise<User> {
  return (await api.get<User>("/auth/me")).data;
}

export async function getProjects(): Promise<Project[]> {
  return (await api.get<Project[]>("/projects")).data;
}

export async function createProject(name: string, description: string): Promise<Project> {
  return (await api.post<Project>("/projects", { name, description })).data;
}

export async function getSimulations(): Promise<Simulation[]> {
  return (await api.get<Simulation[]>("/simulations")).data;
}

export async function createSimulation(projectId: number, name: string): Promise<Simulation> {
  return (await api.post<Simulation>("/simulations", { project_id: projectId, name })).data;
}

export async function advanceSimulation(id: number): Promise<Simulation> {
  return (await api.post<Simulation>(`/simulations/${id}/advance`)).data;
}

export async function getEvents(simulationId: number): Promise<EventLog[]> {
  return (await api.get<EventLog[]>(`/events/${simulationId}`)).data;
}

export async function getAnalytics(): Promise<Analytics> {
  return (await api.get<Analytics>("/analytics")).data;
}
