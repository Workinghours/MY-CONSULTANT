export type UserProfile = {
  fullName: string;
  cgpa: number;
  budgetEur: number;
  targetIntake: string;
  preferredCourse: string;
  careerGoal: string;
  dreamUniversities: string[];
  ieltsTarget: number;
  germanLevel: "A1" | "A2" | "B1" | "B2";
};

export type RoadmapStep = {
  id: string;
  title: string;
  dueDate: string;
  status: "todo" | "in_progress" | "done";
  category: "language" | "documents" | "university" | "visa" | "finance" | "career";
};

export type DocumentItem = {
  id: string;
  name: string;
  status: "missing" | "uploaded" | "verified";
};
