import { DocumentItem, RoadmapStep, UserProfile } from "@/types";

export const starterProfile: UserProfile = {
  fullName: "Student",
  cgpa: 8.1,
  budgetEur: 18000,
  targetIntake: "Winter 2027",
  preferredCourse: "Data Science",
  careerGoal: "AI Engineer in Germany",
  dreamUniversities: ["TU Munich", "RWTH Aachen", "University of Stuttgart"],
  ieltsTarget: 7,
  germanLevel: "A1"
};

export const starterRoadmap: RoadmapStep[] = [
  { id: "r1", title: "Complete IELTS diagnostic test", dueDate: "2026-06-01", status: "in_progress", category: "language" },
  { id: "r2", title: "Finish German A1 speaking challenge streak (21 days)", dueDate: "2026-06-20", status: "todo", category: "language" },
  { id: "r3", title: "Draft SOP v1 and request 2 LORs", dueDate: "2026-07-05", status: "todo", category: "documents" },
  { id: "r4", title: "Finalize university shortlist (8 programs)", dueDate: "2026-07-15", status: "todo", category: "university" },
  { id: "r5", title: "APS application + blocked account plan", dueDate: "2026-08-01", status: "todo", category: "visa" }
];

export const starterDocs: DocumentItem[] = [
  { id: "d1", name: "Passport", status: "verified" },
  { id: "d2", name: "IELTS Scorecard", status: "missing" },
  { id: "d3", name: "SOP", status: "uploaded" },
  { id: "d4", name: "LOR - Professor 1", status: "missing" },
  { id: "d5", name: "Resume", status: "uploaded" },
  { id: "d6", name: "APS Certificate", status: "missing" }
];
