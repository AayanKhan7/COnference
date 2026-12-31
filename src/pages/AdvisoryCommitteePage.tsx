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
        breadcrumbs={[{ label: 'Committees' }, { label: 'Advisory Committee' }]}
      />

      <div className="container-wide py-12 lg:py-16 space-y-10">
        <div className="flex flex-wrap gap-2.5 pb-6 border-b border-border">
          <Link
            to="/organizing-committee"
            className="btn-press px-4 py-2 rounded-md border border-border bg-surface hover:border-primary/40 text-xs sm:text-sm font-semibold text-secondary hover:text-primary"
          >
            ← Organizing Committee
          </Link>
          <Link
            to="/technical-program-committee"
            className="btn-press px-4 py-2 rounded-md border border-border bg-surface hover:border-primary/40 text-xs sm:text-sm font-semibold text-secondary hover:text-primary"
          >
            Technical Program Committee →
          </Link>
        </div>

        <div className="bg-surface border border-border rounded-md p-5 flex items-start gap-3 text-sm text-text-muted">
          <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            National, International, and Local Advisory Committee memberships listed below are
            drawn from the previous edition and are subject to written confirmation / reconfirmation
            for <strong className="text-secondary">ImCReTE 2027</strong>.
          </p>
        </div>

        <CommitteeListView groups={advisoryCommittees} />
      </div>
    </>
  );
}
