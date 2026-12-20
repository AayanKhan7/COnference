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
        breadcrumbs={[
          { label: 'Committees' },
          { label: 'Technical Program Committee' },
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
            to="/advisory-committee"
            className="px-3 py-1.5 rounded-md border border-border bg-surface hover:border-primary/40 text-xs font-semibold text-secondary"
          >
            Advisory Committee &rarr;
          </Link>
        </div>

        <CommitteeListView groups={technicalProgramCommittees} />
      </div>
    </>
  );
}
