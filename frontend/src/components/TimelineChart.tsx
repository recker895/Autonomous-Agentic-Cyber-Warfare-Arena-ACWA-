import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { EventLog } from "../types/acwa";

export function TimelineChart({ events }: { events: EventLog[] }) {
  const data = events
    .slice()
    .reverse()
    .map((event, index) => ({
      name: `${index + 1}`,
      red: event.team === "red" ? event.score_delta : 0,
      blue: event.team === "blue" ? event.score_delta : 0,
      governance: event.team === "governance" ? 1 : 0,
    }));

  return (
    <div className="rounded-md border border-slate-200 bg-white p-5 shadow-panel">
      <h2 className="text-lg font-semibold">Attack Timeline</h2>
      <div className="mt-4 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="red" stackId="a" fill="#e4572e" />
            <Bar dataKey="blue" stackId="a" fill="#2f80ed" />
            <Bar dataKey="governance" stackId="a" fill="#2fbf71" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
