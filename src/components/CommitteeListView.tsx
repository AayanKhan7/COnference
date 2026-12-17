import { Info, UserCheck } from 'lucide-react';
import type { CommitteeGroup } from '../types/conference';

interface CommitteeListViewProps {
  groups: CommitteeGroup[];
}

export function CommitteeListView({ groups }: CommitteeListViewProps) {
  return (
    <div className="space-y-12">
      {groups.map((group) => (
        <section key={group.id} id={group.id} className="scroll-mt-28 space-y-4">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-secondary">
              {group.title}
            </h2>
            <p className="text-sm text-text-muted mt-1">{group.subtitle}</p>
          </div>

          {group.members.length === 0 ? (
            <div className="bg-surface border border-border rounded-lg p-5 flex items-start gap-3 text-sm text-text-muted">
              <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <p>{group.emptyMessage}</p>
            </div>
          ) : group.layout === 'leadership' ? (
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${
                group.members.length === 4
                  ? 'xl:grid-cols-4'
                  : group.members.length === 2
                    ? 'lg:grid-cols-2'
                    : 'lg:grid-cols-3'
              }`}
            >
              {group.members.map((member) => (
                <article
                  key={member.id}
                  className="bg-white border border-border rounded-lg p-5 flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-md bg-primary-tint text-primary flex items-center justify-center shrink-0">
                    <UserCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold text-secondary leading-snug break-words">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-primary mt-0.5">
                      {member.designation}
                    </p>
                    <p className="text-xs sm:text-sm text-text-muted mt-1 leading-relaxed break-words">
                      {member.affiliation}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="border border-border rounded-lg overflow-hidden bg-white">
              <ul className="divide-y divide-border">
                {group.members.map((member) => (
                  <li
                    key={member.id}
                    className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-sm sm:text-base font-bold text-secondary break-words">
                        {member.name}
                      </p>
                      <p className="text-xs sm:text-sm text-text-muted break-words">
                        {member.affiliation}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-primary shrink-0">
                      {member.designation}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
