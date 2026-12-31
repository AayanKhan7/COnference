import { Info } from 'lucide-react';
import type { CommitteeGroup } from '../types/conference';
import { LeadershipPortraitCard } from './LeadershipPortraitCard';

interface CommitteeListViewProps {
  groups: CommitteeGroup[];
}

export function CommitteeListView({ groups }: CommitteeListViewProps) {
  return (
    <div className="space-y-14">
      {groups.map((group) => {
        const isConferenceGroup = group.id === 'conf-leadership';
        return (
          <section key={group.id} id={group.id} className="scroll-mt-28 space-y-6">
            <div className="space-y-1.5 pb-3 border-b border-border">
              <h2 className="section-heading text-secondary">{group.title}</h2>
              <p className="text-sm sm:text-base text-text-muted max-w-3xl">{group.subtitle}</p>
            </div>

            {group.members.length === 0 ? (
              <div className="bg-surface border border-border rounded-md p-5 flex items-start gap-3 text-sm text-text-muted">
                <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <p>{group.emptyMessage}</p>
              </div>
            ) : group.layout === 'leadership' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 items-stretch">
                {group.members.map((member) => (
                  <LeadershipPortraitCard
                    key={member.name}
                    member={member}
                    variant={isConferenceGroup ? 'conference' : 'patron'}
                  />
                ))}
              </div>
            ) : (
              <ul className="divide-y divide-border border-b border-border">
                {group.members.map((member) => (
                  <li
                    key={member.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-sm sm:text-base font-bold text-secondary">
                        {member.name}
                      </p>
                      <p className="text-xs sm:text-sm text-text-muted mt-0.5">
                        {member.affiliation}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-primary shrink-0">
                      {member.designation}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}
