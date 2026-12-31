import { ArrowLeft, ArrowRight } from 'lucide-react';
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
        title="Conference leadership and organizing committee"
        subtitle={`Jointly organized by ${conferenceConfig.organizers}.`}
        breadcrumbs={[{ label: 'Committees' }, { label: 'Organizing Committee' }]}
      />

      <div className="container-wide py-12 lg:py-16 space-y-16">
        <nav aria-label="Related committees" className="flex flex-wrap gap-6 pb-5 border-b border-border text-sm font-semibold">
          <Link
            to="/advisory-committee"
            className="group inline-flex items-center gap-1.5 text-secondary hover:text-primary transition-colors"
          >
            <span>Advisory Committee</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <Link
            to="/technical-program-committee"
            className="group inline-flex items-center gap-1.5 text-secondary hover:text-primary transition-colors"
          >
            <span>Technical Program Committee</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <Link
            to="/speakers"
            className="group inline-flex items-center gap-1.5 text-secondary hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4 sr-only" aria-hidden="true" />
            <span>Keynote Speakers</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </nav>

        <CommitteeListView groups={institutionalLeadership} />
        <CommitteeListView groups={conferenceLeadership} />

        <section id="department-committee" className="scroll-mt-28 space-y-6">
          <div className="space-y-1.5 pb-3 border-b border-border">
            <h2 className="section-heading text-secondary">
              Department-wise organizing committee
            </h2>
            <p className="text-sm sm:text-base text-text-muted">
              Faculty representatives across seven academic departments of Trinity Academy of
              Engineering, Pune.
            </p>
          </div>

          <dl className="divide-y divide-border border-b border-border">
            {departmentOrganizingCommittee.map((dept) => (
              <div
                key={dept.id}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-baseline"
              >
                <dt className="md:col-span-4 font-display text-base font-bold text-secondary">
                  {dept.department}
                </dt>
                <dd className="md:col-span-8">
                  <ul className="space-y-2">
                    {dept.members.map((member) => (
                      <li
                        key={member.name}
                        className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5"
                      >
                        <span className="text-sm sm:text-[0.95rem] font-medium text-text">
                          {member.name}
                        </span>
                        {member.roleNote && (
                          <span className="text-xs font-semibold text-primary">
                            {member.roleNote}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
