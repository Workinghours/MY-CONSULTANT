import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  const { goal = "Study in Germany" } = body as { goal?: string };

  return NextResponse.json({
    summary: `AI roadmap generated for: ${goal}`,
    actions: [
      "Take IELTS diagnostic this week",
      "Start German speaking challenge daily",
      "Shortlist 8 universities by fit and budget",
      "Prepare SOP and LOR drafts",
      "Track APS and blocked account milestones"
    ]
  });
}
