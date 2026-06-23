export function ProgressRing({ value, label }: { value: number; label: string }) {
  const normalized = Math.min(100, Math.max(0, value));
  const stroke = 8;
  const radius = 42;
  const c = 2 * Math.PI * radius;
  const offset = c - (normalized / 100) * c;

  return (
    <div className="glass rounded-2xl p-4 text-center">
      <svg viewBox="0 0 100 100" className="mx-auto h-24 w-24">
        <circle cx="50" cy="50" r={radius} stroke="rgba(255,255,255,0.15)" strokeWidth={stroke} fill="none" />
        <circle
          cx="50"
          cy="50"
          r={radius}
          stroke="#4F8CFF"
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 50 50)"
        />
        <text x="50" y="54" textAnchor="middle" fontSize="16" fill="white">{normalized}%</text>
      </svg>
      <p className="mt-2 text-sm text-slate-300">{label}</p>
    </div>
  );
}
