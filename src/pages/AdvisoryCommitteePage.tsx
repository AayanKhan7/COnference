import { Info } from 'lucide-react';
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
        description="Proposed International, National, and Local Advisory Committees for ImCReTE 2027 at Trinity Academy of Engineering, Pune."
      />
      <PageHeader
        title="Advisory Committee"
        subtitle="National, international, and institutional advisors proposed for ImCReTE 2027."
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

        <div className="bg-surface border border-border rounded-lg p-4 flex items-start gap-3 text-sm text-text-muted">
          <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            National, International, and Local Advisory Committee memberships listed below are
            drawn from the previous edition and are subject to written confirmation / reconfirmation
            for <strong>ImCReTE 2027</strong>.
          </p>
        </div>

        <CommitteeListView groups={advisoryCommittees} />
      </div>
    </>
  );
}
