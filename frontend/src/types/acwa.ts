export type Team = "red" | "blue" | "governance";
export type SimulationStatus = "draft" | "running" | "completed";

export interface User {
  id: number;
  email: string;
  name: string;
  role: string;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  topology: Topology;
  created_at: string;
}

export interface Simulation {
  id: number;
  project_id: number;
  name: string;
  status: SimulationStatus;
  red_score: number;
  blue_score: number;
  governance_score: number;
  created_at: string;
  started_at: string | null;
  completed_at: string | null;
}

export interface EventLog {
  id: number;
  simulation_id: number;
  team: Team;
  agent: string;
  phase: string;
  severity: string;
  message: string;
  score_delta: number;
  metadata_json: Record<string, unknown>;
  created_at: string;
}

export interface Analytics {
  projects: number;
  simulations: number;
  running_simulations: number;
  events: number;
  average_governance_score: number;
  red_total: number;
  blue_total: number;
}

export interface TopologyNode {
  id: string;
  label: string;
  type: string;
  risk: number;
}

export interface TopologyLink {
  source: string;
  target: string;
}

export interface Topology {
  nodes: TopologyNode[];
  links: TopologyLink[];
}
