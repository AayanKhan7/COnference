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
        description="Explore multidisciplinary research domains and subtopics for ImCReTE 2027 at Trinity Academy of Engineering, Pune."
      />
      <PageHeader
        title="Research Tracks & Subtopics"
        subtitle="Filter multidisciplinary engineering domains or search keywords."
        breadcrumbs={[{ label: 'Program' }, { label: 'Research Tracks' }]}
      />

      <div className="container-wide py-12 lg:py-16 space-y-6">
        {!tracksConfirmed && (
          <div className="border border-primary/25 rounded-md p-5 bg-primary-tint/55 flex items-start gap-3 text-sm text-text-muted">
            <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong className="text-secondary">Official Track List To Be Announced:</strong> The
              17ᵗʰ December 2026 notice does not yet finalize specific track names. Below are
              indicative multidisciplinary domains mapped to TAE&apos;s participating departments
              for author preparation.
            </p>
          </div>
        )}

        <ResearchTracksExplorer tracks={researchTracks} enableFilters />
      </div>
    </>
  );
}
