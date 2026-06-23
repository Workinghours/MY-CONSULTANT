# MyConsultant AI

Modern AI-powered web/mobile-first platform for IELTS prep, German learning (A1-B2), and end-to-end Germany study-abroad planning.

## Product Vision
A single system acting as:
- Personal Study Coach
- Germany Roadmap Tracker
- Study Abroad Consultant

## Core Experience Map

### 1) IELTS Preparation Module
- Reading timer engine, listening mock tests
- AI scoring for writing/speaking
- Grammar correction + vocabulary builder
- Band prediction + weak-area analytics
- Adaptive daily goals

### 2) German Learning (A1-B2)
- Flashcards, pronunciation scoring, AI conversation simulator
- Daily quizzes, listening challenges, grammar ladder
- Real-world scenarios: cafes, restaurants, airports, interviews, universities, grocery stores
- Speaking streaks and progress dashboard

### 3) Personalized Germany Roadmap
Inputs: profile, CGPA, budget, preferred course, career goals, dream universities.
Outputs:
- Step-by-step timeline and milestones
- University shortlist tracker + deadlines
- SOP/LOR/Resume checklist
- APS, visa, blocked account, loan, accommodation, and flight trackers

### 4) Personal AI Consultant
Roles combined in one assistant:
- IELTS Tutor
- German Coach
- Study Abroad Consultant
- Visa Assistant
- Career Mentor

Capabilities:
- Q&A, plan generation, scholarship and university recommendations
- Improvement suggestions and deadline reminders

### 5) Document Management
- Upload, organize, status tracking
- Passport, IELTS, SOP, LOR, Resume, APS, visas, financial docs

### 6) Notifications
- Visa appointments, IELTS dates, university deadlines
- Daily study and German class reminders
- Scholarship alerts

### 7) Finance Planning
- Loan and EMI tracker
- Budget and living-expense estimator
- Currency conversion and part-time income estimation

### 8) Career & Entrepreneurship
- Career roadmap and salary projections
- Skills progression tracker
- Entrepreneurship playbook (cafe/restaurant basics, business setup in Germany, networking)

## Suggested Technical Architecture

### Frontend
- Next.js + React + Tailwind + Framer Motion
- Mobile-first responsive layout with dark/light mode
- Glassmorphism UI cards + animated progress visualizations

### Backend
- Node.js BFF/API routes
- Supabase/Firebase for auth, storage, realtime reminders
- PostgreSQL for user roadmap, milestones, and scoring history

### AI Layer
- OpenAI API for:
  - Study-plan generation
  - IELTS writing/speaking evaluation
  - German conversation tutor
  - Personalized recommendations and roadmap optimization
- Speech APIs for pronunciation scoring and speaking interviews

## Initial Data Model (High-level)
- `users`
- `profiles`
- `goals`
- `roadmap_steps`
- `ielts_scores`
- `german_progress`
- `documents`
- `deadlines`
- `notifications`
- `finance_plans`
- `career_paths`

## MVP Implementation Order
1. Auth + onboarding (profile, CGPA, budget, goals)
2. Roadmap timeline generator
3. IELTS & German daily learning modules
4. Document tracking + reminders
5. AI consultant and recommendation engine
6. Finance + career sections
7. Community + job/internship board

## Run Locally
```bash
npm install
npm run dev
```
