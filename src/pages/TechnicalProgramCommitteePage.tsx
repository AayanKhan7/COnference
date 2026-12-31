import { Link } from 'react-router-dom';
import { technicalProgramCommittees } from '../config/conference';
import { CommitteeListView } from '../components/CommitteeListView';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function TechnicalProgramCommitteePage() {
  return (
    <>
      <PageMeta
        title="Technical Program Committee"
        description="Technical Program Committee Chairs and Peer-Review Board for ImCReTE 2027 at Trinity Academy of Engineering, Pune."
      />
      <PageHeader
        title="Technical Program Committee"
        subtitle="Meet the chairs and reviewers responsible for paper selection."
        breadcrumbs={[{ label: 'Committees' }, { label: 'Technical Program Committee' }]}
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
            to="/advisory-committee"
            className="btn-press px-4 py-2 rounded-md border border-border bg-surface hover:border-primary/40 text-xs sm:text-sm font-semibold text-secondary hover:text-primary"
          >
            Advisory Committee →
          </Link>
        </div>

        <CommitteeListView groups={technicalProgramCommittees} />
      </div>
    </>
  );
}
