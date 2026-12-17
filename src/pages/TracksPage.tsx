import { Clock } from 'lucide-react';
import { researchTracks, tracksConfirmed } from '../config/conference';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';
import { ResearchTracksExplorer } from '../components/ResearchTracksExplorer';

export function TracksPage() {
  return (
    <>
      <PageMeta
        title="Research Tracks & Subtopics"
        description="Explore multidisciplinary research domains and indicative subtopics for ImCReTE 2027 at Trinity Academy of Engineering, Pune."
      />
      <PageHeader
        eyebrow="Technical Domains"
        title="Research Tracks & Subtopics"
        subtitle="Filter multidisciplinary engineering domains or search keywords. Official ImCReTE 2027 tracks will be confirmed prior to Call for Papers opening."
        breadcrumbs={[
          { label: 'Program' },
          { label: 'Research Tracks' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        {!tracksConfirmed && (
          <div className="border border-border border-l-4 border-l-primary rounded-lg p-4 bg-surface flex items-start gap-3 text-sm text-text-muted">
            <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong>Official Track List To Be Announced:</strong> The 17 December 2026 notice
              does not yet finalize specific track names. Below are indicative multidisciplinary
              domains mapped to TAE&apos;s participating departments for author preparation.
            </p>
          </div>
        )}

        <ResearchTracksExplorer tracks={researchTracks} enableFilters />
      </div>
    </>
  );
}
