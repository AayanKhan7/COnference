import { researchTracks } from '../config/conference';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';
import { ResearchTracksExplorer } from '../components/ResearchTracksExplorer';

export function TracksPage() {
  return (
    <>
      <PageMeta
        title="Research Tracks & Subtopics"
        description="Filter by domain or search all twelve proposed research tracks and technical subtopics for TECHTONIC 2027."
      />
      <PageHeader
        eyebrow="Technical Domains"
        title="Research Tracks & Subtopics"
        subtitle="Filter tracks by engineering domain or keyword, and expand any track to review representative technical subtopics."
        breadcrumbs={[
          { label: 'Program' },
          { label: 'Research Tracks' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ResearchTracksExplorer tracks={researchTracks} enableFilters />
      </div>
    </>
  );
}
