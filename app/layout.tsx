import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "MyConsultant AI",
  description: "AI study coach + Germany roadmap tracker"
};

const links = [
  ["Home", "/"],
  ["Onboarding", "/onboarding"],
  ["Dashboard", "/dashboard"]
] as const;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 text-sm text-slate-300">
          <span className="font-semibold text-white">MyConsultant AI</span>
          <div className="flex gap-4">
            {links.map(([label, href]) => (
              <Link key={href} href={href} className="hover:text-white">{label}</Link>
            ))}
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
