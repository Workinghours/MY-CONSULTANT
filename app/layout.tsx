import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MyConsultant AI",
  description: "AI study coach + Germany roadmap tracker"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
