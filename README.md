# TECHTONIC 2027 — International Conference Website

Official conference web platform for **TECHTONIC 2027** (*International Conference on Transformative Engineering and Cognitive Technologies for a New Intelligent Century*), hosted by **Trinity Academy of Engineering (TAE)** under **KJ's Educational Institutes (KJEI)**, Pune, India, in association with **IEEE Pune Section**.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router v6**
- **Lucide React**

## Getting Started

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Type-check with TypeScript
npm run lint

# Create production build
npm run build

# Preview production build locally
npm run preview
```

## Centralized Conference Configuration

All conference metadata, dates, tracks, committees, speakers, registration categories, downloads, and schedules are centralized in:

- `src/config/conference.ts`
- `src/types/conference.ts`

Before going live, update `src/config/conference.ts` to activate:
- Confirmed conference dates (`dates.confirmed`, `dates.startDateISO`, `dates.endDateISO` — automatically enables the hero countdown timer and Event JSON-LD schema)
- Participation mode (`participationMode`)
- Paper submission portal URL (`submissionPortal`)
- Approved brochure and template download links (`brochure`, `downloadResources`)
- IEEE Conference Record Number (`association.conferenceRecordNumber`)
- Keynote speakers (`keynoteSpeakers`), committee rosters (`organizingCommittees`, `advisoryCommittees`, `technicalProgramCommittees`), and registration fees (`registrationCategories`, `registrationPortal`)

## Implemented Routes

- `/` — Home (overview previews)
- `/about-conference` — About TECHTONIC 2027
- `/about-tae` — About TAE & KJEI
- `/call-for-papers` — Call for Papers
- `/tracks` — Research Tracks & Subtopics (domain filters, search, expandable subtopics)
- `/important-dates` — Important Dates Timeline
- `/author-guidelines` — Author Guidelines
- `/paper-submission` — Paper Submission
- `/registration` — Registration & Fees
- `/speakers` — Keynote Speakers
- `/organizing-committee` — Organizing Committee & Patrons
- `/advisory-committee` — Advisory Committee
- `/technical-program-committee` — Technical Program Committee
- `/schedule` — Conference Schedule (day-wise tabs & track/type filters)
- `/publication` — Publication & Indexing
- `/downloads` — Downloads & Resources
- `/previous-conferences` — Previous Conferences Archive
- `/gallery` — Campus & Academic Gallery (filterable + accessible lightbox)
- `/venue` — Venue & Accommodation
- `/contact` — Contact & FAQ
- `/privacy-policy` — Privacy Policy
