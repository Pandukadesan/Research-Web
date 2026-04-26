
# AI-Driven Vehicle Service Platform — Research Website

A clean, professional, multi-page academic research site presenting the project on AI + blockchain for vehicle service transparency.

## Design System
- **Theme**: White background, professional blue accent (deep blue primary, lighter blue highlights), neutral grays for text
- **Typography**: Clean sans-serif (Inter), strong hierarchy, comfortable reading width
- **Style**: Minimal, academic, lots of whitespace, subtle borders/cards, no heavy graphics or animations
- **Layout**: Sticky top navigation bar with project short-name + 7 page links, responsive mobile menu, consistent page header pattern, simple footer with copyright + university line

## Pages & Routes

### 1. Home (`/`)
- Hero: Project full title, one-line tagline, short 2–3 sentence intro
- "Core Features" section: 4 simple feature cards
  1. Acoustic Fault Detection (MFCC + XGBoost)
  2. Repair Cost Prediction (Random Forest + LSTM)
  3. Mileage Fraud Detection (AI validation)
  4. Blockchain Service Records (Ethereum)
- CTA buttons: "Explore Domain" → /domain, "View Documents" → /documents

### 2. Domain (`/domain`)
Sectioned long-form page with anchor-style headings:
- **Literature Survey** — existing systems lack integration & transparency
- **Research Gap** — no unified AI + blockchain system
- **Research Problem** — fraud, poor diagnostics, unclear costs
- **Objectives** — build integrated intelligent platform (bullet list)
- **Methodology** — AI models + blockchain validation workflow (numbered steps)
- **Technologies Used** — chip/badge grid: XGBoost, Random Forest, LSTM, MFCC, YAMNet, Ethereum, Solidity, Python

### 3. Milestones (`/milestones`)
Vertical timeline / simple ordered list:
- Project Proposal
- Progress Presentation 1 (PP1)
- Progress Presentation 2 (PP2)
- Final Submission
- Viva
Each item has status badge (Completed / In Progress / Upcoming — placeholder).

### 4. Documents (`/documents`)
Card list with placeholder download links:
- Project Proposal Report
- Literature Review
- PP1 Report
- PP2 Report
- Final Thesis
- Research Paper
Each card: title, short description, "Download PDF" button (placeholder `#`).

### 5. Presentations (`/presentations`)
Card grid with placeholder slide links:
- Proposal Presentation
- PP1 Slides
- PP2 Slides
- Final Presentation
Each card: title, date placeholder, "View Slides" button.

### 6. About Us (`/about`)
Two simple sections:
- **Supervisors** — name, role, affiliation (placeholders)
- **Team Members** — 4 student cards with name, index number, specialization (placeholders)
Plain card layout, no photos required (placeholder avatar/initials).

### 7. Contact (`/contact`)
- Contact info block: project email, university, department (placeholders)
- Simple contact form: Name, Email, Subject, Message
- Form uses zod validation (length limits, email format), shows toast on submit (no backend wiring — frontend-only with success toast)

### 404 (existing NotFound)
Keep as-is, restyled to match theme.

## Components to Build
- `Navbar` — sticky top nav, active link highlighting, mobile hamburger sheet
- `Footer` — minimal, single line + small links
- `PageHeader` — reusable page title + subtitle band
- `FeatureCard`, `SectionBlock`, `TimelineItem`, `DocumentCard`, `TeamCard`

## Notes
- All content text drawn from your brief, kept concise and academic in tone
- Placeholder links/emails clearly marked so you can swap them in later
- Fully responsive (mobile, tablet, desktop)
- No backend needed for this scope — contact form is frontend-only with validation and toast feedback. If you later want real email delivery, we can add Lovable Cloud + an edge function.
