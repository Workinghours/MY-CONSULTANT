"use client";
import { useState } from "react";
import { starterProfile } from "@/data/mock";

export default function OnboardingPage() {
  const [profile, setProfile] = useState(starterProfile);

  return (
    <main className="mx-auto max-w-4xl px-5 py-8">
      <h1 className="mb-4 text-2xl font-bold">Student Onboarding</h1>
      <div className="glass grid gap-4 rounded-2xl p-5 sm:grid-cols-2">
        {Object.entries(profile).map(([key, value]) => (
          <label key={key} className="text-sm">
            <span className="mb-1 block capitalize text-slate-300">{key}</span>
            <input
              className="w-full rounded-lg border border-white/10 bg-black/20 p-2"
              value={Array.isArray(value) ? value.join(", ") : String(value)}
              onChange={(e) => setProfile((p) => ({ ...p, [key]: e.target.value }))}
            />
          </label>
        ))}
      </div>
    </main>
  );
}
