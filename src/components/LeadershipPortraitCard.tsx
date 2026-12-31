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
      {/* Clean editorial studio portrait — zero puffy card chrome */}
      <div className="relative aspect-[4/4.6] w-full bg-[#e9edf2] rounded-md overflow-hidden border border-border">
        {showPhoto && member.photoUrl ? (
          <img
            key={member.photoUrl}
            src={member.photoUrl}
            alt={member.altText ?? `${member.name} — ${member.designation}`}
            width={400}
            height={460}
            decoding="async"
            onError={() => setFailedUrl(member.photoUrl ?? null)}
            style={{
              objectPosition: member.photoPosition ?? '50% 18%',
            }}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-surface-alt">
            <UserRound className="w-8 h-8 text-text-subtle mb-2" aria-hidden="true" />
            <span className="font-display text-sm font-bold text-secondary">{initials}</span>
            <span className="text-xs text-text-subtle mt-1">Official photo pending</span>
          </div>
        )}
      </div>

      {/* Direct typographic caption underneath */}
      <div className="pt-3.5 space-y-1 flex-1 flex flex-col">
        <span className="text-xs font-semibold text-primary">{member.designation}</span>
        <h3 className="font-display text-base font-bold text-secondary leading-snug">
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
              variant === 'conference' ? 'pt-2' : 'pt-0.5'
            }`}
          >
            {member.affiliation}
          </p>
        )}
      </div>
    </article>
  );
}
