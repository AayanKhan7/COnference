import { useState } from 'react';
import { UserRound } from 'lucide-react';
import type { CommitteeMember } from '../types/conference';

interface LeadershipPortraitCardProps {
  member: CommitteeMember;
  variant?: 'patron' | 'conference';
}

function getInitials(name: string): string {
  const cleaned = name
    .replace(/\b(Hon\.|Shri\.|Dr\.|Prof\.|Mrs\.|Mr\.|Ms\.)\s*/gi, '')
    .trim();

  const parts = cleaned.split(/\s+/).filter(Boolean);

  if (parts.length === 0) return 'TAE';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function LeadershipPortraitCard({
  member,
  variant = 'patron',
}: LeadershipPortraitCardProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const showPhoto = Boolean(member.photoUrl) && failedUrl !== member.photoUrl;
  const initials = getInitials(member.name);

  return (
    <article className="flex flex-col h-full min-w-0 group">
      {/* Studio editorial portrait frame on warm archival ground */}
      <div className="relative aspect-[4/4.6] w-full bg-surface-alt rounded-[3px] overflow-hidden border border-border-strong/60">
        {showPhoto && member.photoUrl ? (
          <img
            key={member.photoUrl}
            src={member.photoUrl}
            alt={member.altText ?? `${member.name} — ${member.designation}`}
            width={400}
            height={460}
            loading="lazy"
            decoding="async"
            onError={() => setFailedUrl(member.photoUrl ?? null)}
            style={{
              objectPosition: member.photoPosition ?? '50% 18%',
            }}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-surface-alt">
            <UserRound className="w-8 h-8 text-text-subtle mb-2" strokeWidth={1.6} aria-hidden="true" />
            <span className="font-display text-lg font-semibold text-secondary">{initials}</span>
            <span className="text-xs text-text-subtle mt-1">Official photo pending</span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-primary scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100"
        />
      </div>

      {/* Clean typographic caption below */}
      <div className="pt-4 space-y-1 flex-1 flex flex-col border-b border-border pb-4">
        <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-primary">
          {member.designation}
        </span>
        <h3 className="font-display text-[1.12rem] font-semibold text-secondary leading-snug tracking-[-0.015em]">
          {member.name}
        </h3>
        {member.department && (
          <p className="text-xs font-medium text-text-muted leading-relaxed">
            {member.department}
          </p>
        )}
        {member.affiliation && (
          <p
            className={`text-xs text-text-subtle leading-relaxed mt-auto ${
              variant === 'conference' ? 'pt-2' : 'pt-1'
            }`}
          >
            {member.affiliation}
          </p>
        )}
      </div>
    </article>
  );
}
