import { useEffect, useMemo, useState } from "react";
import { Activity, BarChart3, Gauge, Layers3, LogOut, Play, Plus, ShieldCheck, Swords } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  advanceSimulation,
  createProject,
  createSimulation,
  getAnalytics,
  getEvents,
  getProjects,
  getSimulations,
  login,
  me,
} from "../api/client";
import { EventLogPanel } from "../components/EventLogPanel";
import { MetricCard } from "../components/MetricCard";
import { TimelineChart } from "../components/TimelineChart";
import { TopologyViewer } from "../components/TopologyViewer";
import type { Analytics, EventLog, Project, Simulation, User } from "../types/acwa";

export function App() {
  const [token, setToken] = useState(() => localStorage.getItem("acwa_token"));
  const [user, setUser] = useState<User | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [simulations, setSimulations] = useState<Simulation[]>([]);
  const [events, setEvents] = useState<EventLog[]>([]);
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [selectedSimulationId, setSelectedSimulationId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const selectedProject = useMemo(
    () => projects.find((project) => project.id === selectedProjectId) ?? projects[0],
    [projects, selectedProjectId],
  );
  const selectedSimulation = useMemo(
    () => simulations.find((simulation) => simulation.id === selectedSimulationId) ?? simulations[0],
    [simulations, selectedSimulationId],
  );

  async function refresh() {
    const [profile, nextProjects, nextSimulations, nextAnalytics] = await Promise.all([
      me(),
      getProjects(),
      getSimulations(),
      getAnalytics(),
    ]);
    setUser(profile);
    setProjects(nextProjects);
    setSimulations(nextSimulations);
    setAnalytics(nextAnalytics);
    if (!selectedProjectId && nextProjects[0]) setSelectedProjectId(nextProjects[0].id);
    if (!selectedSimulationId && nextSimulations[0]) setSelectedSimulationId(nextSimulations[0].id);
  }

  useEffect(() => {
    if (!token) return;
    refresh().catch(() => {
      localStorage.removeItem("acwa_token");
      setToken(null);
    });
  }, [token]);

  useEffect(() => {
    if (!selectedSimulation) return;
    getEvents(selectedSimulation.id).then(setEvents).catch(() => setEvents([]));
  }, [selectedSimulation?.id]);

  if (!token) {
    return <LoginScreen onLogin={setToken} />;
  }

  async function handleCreateProject(formData: FormData) {
    const name = String(formData.get("name") ?? "");
    const description = String(formData.get("description") ?? "");
    if (!name.trim()) return;
    const project = await createProject(name, description);
    setSelectedProjectId(project.id);
    await refresh();
  }

  async function handleCreateSimulation() {
    const project = selectedProject ?? projects[0];
    if (!project) return;
    const sim = await createSimulation(project.id, `${project.name} Simulation ${simulations.length + 1}`);
    setSelectedSimulationId(sim.id);
    await refresh();
  }

  async function handleAdvance() {
    if (!selectedSimulation) return;
    const sim = await advanceSimulation(selectedSimulation.id);
    setSelectedSimulationId(sim.id);
    await refresh();
    setEvents(await getEvents(sim.id));
  }

  return (
    <main className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-signal">ACWA</p>
            <h1 className="text-xl font-semibold text-ink">Autonomous Agentic Cyber Warfare Arena</h1>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-600">
            <span>{user?.name}</span>
            <button
              className="grid h-10 w-10 place-items-center rounded-md border border-slate-200 bg-white"
              title="Log out"
              onClick={() => {
                localStorage.removeItem("acwa_token");
                setToken(null);
              }}
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6">
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <MetricCard label="Projects" value={analytics?.projects ?? 0} icon={Layers3} accent="#3f5666" />
          <MetricCard label="Running Simulations" value={analytics?.running_simulations ?? 0} icon={Activity} accent="#2f80ed" />
          <MetricCard label="Governance Score" value={`${analytics?.average_governance_score ?? 0}`} icon={Gauge} accent="#2fbf71" />
          <MetricCard label="Event Logs" value={analytics?.events ?? 0} icon={BarChart3} accent="#e4572e" />
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[360px_1fr]">
          <aside className="space-y-4">
            <div className="rounded-md border border-slate-200 bg-white p-5 shadow-panel">
              <h2 className="text-lg font-semibold">Simulation Projects</h2>
              <form
                className="mt-4 space-y-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  handleCreateProject(new FormData(event.currentTarget)).catch((reason) => setError(String(reason)));
                  event.currentTarget.reset();
                }}
              >
                <input name="name" className="w-full rounded-md border border-slate-300 px-3 py-2" placeholder="Project name" />
                <textarea
                  name="description"
                  className="min-h-20 w-full rounded-md border border-slate-300 px-3 py-2"
                  placeholder="Scenario objective"
                />
                <button className="inline-flex h-10 items-center gap-2 rounded-md bg-ink px-3 text-sm font-semibold text-white">
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Create Project
                </button>
              </form>
              <div className="mt-4 space-y-2">
                {projects.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => setSelectedProjectId(project.id)}
                    className={`w-full rounded-md border px-3 py-2 text-left text-sm ${
                      selectedProject?.id === project.id ? "border-ink bg-slate-100" : "border-slate-200 bg-white"
                    }`}
                  >
                    <span className="block font-semibold">{project.name}</span>
                    <span className="block truncate text-slate-500">{project.description}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-md border border-slate-200 bg-white p-5 shadow-panel">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Agent Controls</h2>
                <button
                  onClick={handleCreateSimulation}
                  className="grid h-9 w-9 place-items-center rounded-md border border-slate-200"
                  title="Create simulation"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <select
                value={selectedSimulation?.id ?? ""}
                onChange={(event) => setSelectedSimulationId(Number(event.target.value))}
                className="mt-4 w-full rounded-md border border-slate-300 px-3 py-2"
              >
                {simulations.map((simulation) => (
                  <option key={simulation.id} value={simulation.id}>
                    {simulation.name}
                  </option>
                ))}
              </select>
              <button
                onClick={handleAdvance}
                className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-signal px-3 text-sm font-semibold text-white"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                Advance Simulation
              </button>
              {selectedSimulation && (
                <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
                  <Score label="Red" value={selectedSimulation.red_score} icon={Swords} />
                  <Score label="Blue" value={selectedSimulation.blue_score} icon={ShieldCheck} />
                  <Score label="Gov" value={selectedSimulation.governance_score} icon={Gauge} />
                </div>
              )}
              {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
            </div>
          </aside>

          <section className="space-y-6">
            <TopologyViewer topology={selectedProject?.topology} />
            <div className="grid gap-6 xl:grid-cols-2">
              <TimelineChart events={events} />
              <EventLogPanel events={events} />
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}

function Score({ label, value, icon: Icon }: { label: string; value: number; icon: LucideIcon }) {
  return (
    <div className="rounded-md bg-slate-100 p-3">
      <Icon className="mx-auto h-4 w-4 text-steel" aria-hidden="true" />
      <p className="mt-1 text-xs text-slate-500">{label}</p>
      <p className="font-semibold">{Math.round(value)}</p>
    </div>
  );
}

function LoginScreen({ onLogin }: { onLogin: (token: string) => void }) {
  const [error, setError] = useState("");

  return (
    <main className="grid min-h-screen place-items-center bg-ink px-4">
      <form
        className="w-full max-w-md rounded-md bg-white p-6 shadow-panel"
        onSubmit={async (event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          try {
            const token = await login(String(form.get("email")), String(form.get("password")));
            onLogin(token);
          } catch {
            setError("Invalid credentials");
          }
        }}
      >
        <p className="text-xs font-semibold uppercase tracking-wide text-signal">ACWA Command</p>
        <h1 className="mt-2 text-2xl font-semibold">Sign in</h1>
        <input
          name="email"
          defaultValue="admin@acwa.local"
          className="mt-6 w-full rounded-md border border-slate-300 px-3 py-2"
          placeholder="Email"
        />
        <input
          name="password"
          type="password"
          defaultValue="ChangeMe123!"
          className="mt-3 w-full rounded-md border border-slate-300 px-3 py-2"
          placeholder="Password"
        />
        <button className="mt-4 h-10 w-full rounded-md bg-signal px-3 font-semibold text-white">Sign in</button>
        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
      </form>
    </main>
  );
}
