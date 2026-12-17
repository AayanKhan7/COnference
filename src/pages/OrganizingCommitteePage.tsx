import { Link } from 'react-router-dom';
import { organizingCommittees } from '../config/conference';
import { CommitteeListView } from '../components/CommitteeListView';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function OrganizingCommitteePage() {
  return (
    <>
      <PageMeta
        title="Organizing Committee"
        description="Chief Patrons, Patrons, General Chairs, Conveners, and Organizing Committee for TECHTONIC 2027 at TAE Pune."
      />
      <PageHeader
        eyebrow="Conference Governance"
        title="Organizing Committee"
        subtitle="Institutional patrons, conference chairs, conveners, and faculty coordinators guiding TECHTONIC 2027."
        breadcrumbs={[
          { label: 'Committees' },
          { label: 'Organizing Committee' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="flex flex-wrap gap-2 pb-4 border-b border-border">
          <Link
            to="/advisory-committee"
            className="px-3 py-1.5 rounded-md border border-border bg-surface hover:border-primary/40 text-xs font-semibold text-secondary"
          >
            Advisory Committee &rarr;
          </Link>
          <Link
            to="/technical-program-committee"
            className="px-3 py-1.5 rounded-md border border-border bg-surface hover:border-primary/40 text-xs font-semibold text-secondary"
          >
            Technical Program Committee &rarr;
          </Link>
        </div>

        <CommitteeListView groups={organizingCommittees} />
      </div>
    </>
  );
}
