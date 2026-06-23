import { FeatureCard } from "./components/FeatureCard";
import { modules } from "@/lib/modules";

export default function HomePage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-5 py-10">
      <header className="glass rounded-3xl p-8">
        <p className="text-sm uppercase tracking-widest text-mint">MyConsultant AI</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-5xl">
          Personal IELTS + German + Germany Study Abroad Coach
        </h1>
        <p className="mt-4 max-w-3xl text-slate-300">
          A modern, mobile-first platform blending Duolingo-style learning, ChatGPT-powered coaching,
          and Notion-like planning. Built for Indian students targeting higher education and long-term
          career growth in Germany.
        </p>
      </header>

      <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((module) => (
          <FeatureCard key={module.title} title={module.title} items={module.items} />
        ))}
      </section>
    </main>
  );
}
