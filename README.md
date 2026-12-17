# ImCReTE 2027 — International Conference Website

Official conference web platform for **ImCReTE 2027** (*4th International Multidisciplinary Conference on Research, Technology & Engineering*), scheduled for **2nd & 3rd April 2027 (Hybrid Mode)** at **Trinity Academy of Engineering (TAE)**, Pune, India.

Jointly organized by the **Department of Computer Engineering** and **Research & Development (R&D) Cell**, Trinity Academy of Engineering, Pune.

**Proposed Associations**: Langbustech University (New Jersey, USA) and Springer / ASME Publisher *(subject to formal confirmation)*.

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

All conference details, dates, IST countdown target (`2027-04-02T09:00:00+05:30`), leadership, department-wise organizing committee, proposed associations, tracks, fees, and downloads are centralized in:

- `src/config/conference.ts`
- `src/types/conference.ts`

Pending items (marked **To be announced** until ratified):
- Conference theme and official research tracks (`tracksConfirmed`)
- Paper submission deadlines & submission portal URL (`importantDates`, `submissionPortal`)
- Registration fees & registration portal (`registrationCategories`, `registrationPortal`)
- Keynote speakers (`keynoteSpeakers`), Advisory & TPC rosters (`advisoryCommittees`, `technicalProgramCommittees`)
- Confirmed publication & indexing partners (`proposedAssociations`)
- Detailed session timings (`scheduleFramework`), conference brochure PDF (`brochure`), and dedicated conference email
