import { Building2, Link as LinkIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  conferenceConfig,
  conferenceLeadership,
  departmentOrganizingCommittee,
  institutionalLeadership,
} from '../config/conference';
import { CommitteeListView } from '../components/CommitteeListView';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function OrganizingCommitteePage() {
  return (
    <>
      <PageMeta
        title="Organizing Committee & Leadership"
        description="Official Institutional Leadership, Convener, Coordinator, Co-Conveners, and Department-Wise Organizing Committee for ImCReTE 2027 at TAE Pune."
      />
      <PageHeader
        eyebrow={`Official Notice — ${conferenceConfig.noticeDate}`}
        title="Conference Leadership & Organizing Committee"
        subtitle={`Jointly organized by ${conferenceConfig.organizers}.`}
        breadcrumbs={[
          { label: 'Committees' },
          { label: 'Organizing Committee' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Related Committee Links */}
        <div className="flex flex-wrap gap-2 pb-4 border-b border-border">
          <Link
            to="/advisory-committee"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface hover:border-primary/40 text-xs font-semibold text-secondary"
          >
            <LinkIcon className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
            <span>Advisory Committee &rarr;</span>
          </Link>
          <Link
            to="/technical-program-committee"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface hover:border-primary/40 text-xs font-semibold text-secondary"
          >
            <LinkIcon className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
            <span>Technical Program Committee &rarr;</span>
          </Link>
        </div>

        {/* Institutional Leadership (Chief Patron & Principal) */}
        <CommitteeListView groups={institutionalLeadership} />

        {/* Official Conference Leadership (Convener, Coordinator, Co-Conveners) */}
        <CommitteeListView groups={conferenceLeadership} />

        {/* Department-wise Organizing Committee */}
        <section id="department-committee" className="scroll-mt-28 space-y-5">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-secondary">
              Department-Wise Organizing Committee
            </h2>
            <p className="text-sm text-text-muted mt-1">
              Faculty representatives across seven academic departments of Trinity Academy of
              Engineering, Pune.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {departmentOrganizingCommittee.map((dept) => (
              <article
                key={dept.id}
                className="bg-white border border-border rounded-lg p-5 space-y-3"
              >
                <div className="flex items-center gap-2.5 pb-2.5 border-b border-border">
                  <div className="w-8 h-8 rounded bg-surface border border-border text-primary flex items-center justify-center shrink-0">
                    <Building2 className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-bold text-secondary">
                    {dept.department}
                  </h3>
                </div>

                <ul className="space-y-2.5">
                  {dept.members.map((member) => (
                    <li key={member.name} className="space-y-0.5">
                      <p className="text-sm font-semibold text-text break-words">{member.name}</p>
                      {member.roleNote && (
                        <p className="text-xs font-medium text-primary">{member.roleNote}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
