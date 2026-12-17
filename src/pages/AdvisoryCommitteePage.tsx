import { Link } from 'react-router-dom';
import { advisoryCommittees } from '../config/conference';
import { CommitteeListView } from '../components/CommitteeListView';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function AdvisoryCommitteePage() {
  return (
    <>
      <PageMeta
        title="Advisory Committee"
        description="International and National Advisory Committees for TECHTONIC 2027 at Trinity Academy of Engineering, Pune."
      />
      <PageHeader
        eyebrow="Academic Counsel"
        title="Advisory Committee"
        subtitle="International and national academic and industry advisors guiding scholarly quality and strategic outreach."
        breadcrumbs={[
          { label: 'Committees' },
          { label: 'Advisory Committee' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="flex flex-wrap gap-2 pb-4 border-b border-border">
          <Link
            to="/organizing-committee"
            className="px-3 py-1.5 rounded-md border border-border bg-surface hover:border-primary/40 text-xs font-semibold text-secondary"
          >
            &larr; Organizing Committee
          </Link>
          <Link
            to="/technical-program-committee"
            className="px-3 py-1.5 rounded-md border border-border bg-surface hover:border-primary/40 text-xs font-semibold text-secondary"
          >
            Technical Program Committee &rarr;
          </Link>
        </div>

        <CommitteeListView groups={advisoryCommittees} />
      </div>
    </>
  );
}
