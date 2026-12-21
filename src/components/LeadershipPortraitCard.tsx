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

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function LeadershipPortraitCard({
  member,
  variant = 'patron',
}: LeadershipPortraitCardProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  const showPhoto =
    Boolean(member.photoUrl) && failedUrl !== member.photoUrl;

  const initials = getInitials(member.name);

  return (
    <article
      className={`
        relative flex h-full min-w-0
        bg-white border border-border
        rounded-lg overflow-hidden
        ${variant === 'conference'
          ? 'min-h-[190px]'
          : 'min-h-[176px]'
        }
      `}
    >
      {/* Portrait */}
      <div
        className="
          relative w-[35%] min-w-[90px] max-w-[128px]
          shrink-0 self-stretch
          bg-surface border-r border-border
          overflow-hidden
        "
      >
        {showPhoto && member.photoUrl ? (
          <img
            key={member.photoUrl}
            src={member.photoUrl}
            alt={
              member.altText ??
              `${member.name} — ${member.designation}`
            }
            loading="lazy"
            decoding="async"
            onError={() => setFailedUrl(member.photoUrl ?? null)}
            style={{
              objectPosition: member.photoPosition ?? '50% 20%',
            }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div
            className="
              absolute inset-0 flex flex-col
              items-center justify-center
              p-2 text-center bg-surface
            "
          >
            <div
              className="
                w-10 h-10 rounded-full bg-primary-tint
                border border-primary/20 text-primary
                flex items-center justify-center mb-2
              "
            >
              <UserRound
                className="w-5 h-5"
                aria-hidden="true"
              />
            </div>

            <span className="font-display text-xs font-bold text-secondary">
              {initials}
            </span>

            <span className="text-[10px] text-text-subtle mt-1">
              Official photo pending
            </span>
          </div>
        )}
      </div>

      {/* Profile information */}
      <div
        className="
          min-w-0 flex-1
          flex flex-col justify-center
          px-3 py-4
          gap-2
        "
      >
        {/* Designation */}
        <span
          className="
            text-primary font-semibold uppercase
            break-words tracking-[0.05em]
          "
          style={{
            fontSize: '11px',
            lineHeight: '1.4',
          }}
        >
          {member.designation}
        </span>

        {/* Name */}
        <h3
          className="
            font-display font-bold
            text-secondary break-words
          "
          style={{
            fontSize: '14px',
            lineHeight: '1.4',
            margin: 0,
          }}
        >
          {member.name}
        </h3>

        {/* Department */}
        {member.department && (
          <span
            className="
              font-medium text-text-muted break-words
            "
            style={{
              fontSize: '12px',
              lineHeight: '1.45',
            }}
          >
            {member.department}
          </span>
        )}

        {/* Affiliation */}
        {member.affiliation && (
          <div className="border-t border-border pt-2">
            <span
              className="text-text-subtle break-words"
              style={{
                fontSize: '11px',
                lineHeight: '1.4',
              }}
            >
              {member.affiliation}
            </span>
          </div>
        )}
      </div>
    </article>
  );
}
