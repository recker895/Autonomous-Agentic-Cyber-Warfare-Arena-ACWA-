import type { EventLog } from "../types/acwa";

const teamStyles = {
  red: "bg-red-50 text-red-700",
  blue: "bg-sky-50 text-sky-700",
  governance: "bg-emerald-50 text-emerald-700",
};

export function EventLogPanel({ events }: { events: EventLog[] }) {
  return (
    <div className="rounded-md border border-slate-200 bg-white p-5 shadow-panel">
      <h2 className="text-lg font-semibold">Real-Time Event Logs</h2>
      <div className="mt-4 max-h-[420px] space-y-3 overflow-auto pr-1">
        {events.map((event) => (
          <div key={event.id} className="rounded-md border border-slate-200 p-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`rounded-md px-2 py-1 text-xs font-semibold ${teamStyles[event.team]}`}>{event.team}</span>
              <span className="text-sm font-medium">{event.agent}</span>
              <span className="text-xs text-slate-500">{new Date(event.created_at).toLocaleString()}</span>
            </div>
            <p className="mt-2 text-sm text-slate-700">{event.message}</p>
            <p className="mt-1 text-xs text-slate-500">
              {event.phase} | severity {event.severity} | score delta {event.score_delta}
            </p>
          </div>
        ))}
        {events.length === 0 && <p className="text-sm text-slate-500">No events yet.</p>}
      </div>
    </div>
  );
}
