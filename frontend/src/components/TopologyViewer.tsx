import { Shield, Server, Database, Monitor } from "lucide-react";
import type { Topology } from "../types/acwa";

const iconMap = {
  security: Shield,
  server: Server,
  database: Database,
  client: Monitor,
};

export function TopologyViewer({ topology }: { topology?: Topology }) {
  if (!topology) {
    return <div className="rounded-md border border-slate-200 bg-white p-5">No topology selected.</div>;
  }

  return (
    <div className="rounded-md border border-slate-200 bg-white p-5 shadow-panel">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Virtual Network Topology</h2>
        <span className="text-sm text-slate-500">{topology.nodes.length} nodes</span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {topology.nodes.map((node) => {
          const Icon = iconMap[node.type as keyof typeof iconMap] ?? Server;
          return (
            <div key={node.id} className="rounded-md border border-slate-200 p-3">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-md bg-slate-100 text-steel">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold">{node.label}</p>
                  <p className="text-xs uppercase tracking-wide text-slate-500">{node.type}</p>
                </div>
              </div>
              <div className="mt-3 h-2 rounded-full bg-slate-100">
                <div
                  className="h-2 rounded-full bg-signal"
                  style={{ width: `${Math.min(100, Math.max(0, node.risk))}%` }}
                />
              </div>
              <p className="mt-1 text-xs text-slate-500">Risk {node.risk}%</p>
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {topology.links.map((link) => (
          <span key={`${link.source}-${link.target}`} className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">
            {link.source} &gt; {link.target}
          </span>
        ))}
      </div>
    </div>
  );
}
