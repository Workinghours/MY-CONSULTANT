import { ProgressRing } from "@/components/ProgressRing";
import { RoadmapTable } from "@/components/RoadmapTable";
import { starterDocs, starterRoadmap } from "@/data/mock";

export default function DashboardPage() {
  const verifiedDocs = starterDocs.filter((d) => d.status === "verified").length;
  const uploadedDocs = starterDocs.filter((d) => d.status !== "missing").length;

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-5 py-8">
      <h1 className="text-2xl font-bold">Germany Roadmap Dashboard</h1>

      <section className="grid gap-4 sm:grid-cols-3">
        <ProgressRing value={64} label="IELTS readiness" />
        <ProgressRing value={42} label="German progression" />
        <ProgressRing value={Math.round((uploadedDocs / starterDocs.length) * 100)} label="Documents complete" />
      </section>

      <RoadmapTable steps={starterRoadmap} />

      <section className="glass rounded-2xl p-5">
        <h2 className="mb-2 text-lg font-semibold">Document Tracker</h2>
        <p className="mb-3 text-sm text-slate-300">Verified: {verifiedDocs} • Uploaded/Verified: {uploadedDocs} • Total: {starterDocs.length}</p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {starterDocs.map((doc) => (
            <li key={doc.id} className="rounded-lg border border-white/10 p-2 text-sm">
              {doc.name} <span className="text-slate-400">({doc.status})</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
