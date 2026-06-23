import { RoadmapStep } from "@/types";

const statusClass: Record<RoadmapStep["status"], string> = {
  todo: "bg-slate-600/40 text-slate-200",
  in_progress: "bg-blue-500/30 text-blue-100",
  done: "bg-emerald-500/30 text-emerald-100"
};

export function RoadmapTable({ steps }: { steps: RoadmapStep[] }) {
  return (
    <div className="glass overflow-hidden rounded-2xl">
      <table className="w-full text-left text-sm">
        <thead className="bg-white/5 text-slate-300">
          <tr>
            <th className="p-3">Step</th><th className="p-3">Due</th><th className="p-3">Category</th><th className="p-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {steps.map((s) => (
            <tr key={s.id} className="border-t border-white/10">
              <td className="p-3">{s.title}</td>
              <td className="p-3">{s.dueDate}</td>
              <td className="p-3 capitalize">{s.category}</td>
              <td className="p-3"><span className={`rounded-full px-2 py-1 text-xs ${statusClass[s.status]}`}>{s.status.replace("_", " ")}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
