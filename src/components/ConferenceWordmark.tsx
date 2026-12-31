interface ConferenceWordmarkProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  variant?: 'light' | 'dark';
}

/**
 * Pure typographic identity for ImCReTE 2027 (no invented conference crest/logo).
 */
export function ConferenceWordmark({
  size = 'md',
  showSubtitle = true,
  variant = 'dark',
}: ConferenceWordmarkProps) {
  const titleColor = variant === 'light' ? 'text-white' : 'text-secondary';
  const subColor = variant === 'light' ? 'text-white/65' : 'text-text-subtle';
  const yearColor = variant === 'light' ? 'text-accent-light' : 'text-primary';

  const sizeClasses =
    size === 'sm'
      ? 'text-lg sm:text-xl'
      : size === 'lg'
        ? 'text-2xl sm:text-3xl'
        : 'text-lg';

  return (
    <div className="inline-flex flex-col leading-none select-none min-w-0">
      <div className="flex items-center gap-2">
        <span
          className={`font-display font-extrabold tracking-[-0.035em] whitespace-nowrap ${sizeClasses} ${titleColor}`}
        >
          ImCReTE <span className={yearColor}>2027</span>
        </span>
        {size !== 'sm' && (
          <span
            className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${
              variant === 'light'
                ? 'text-accent-light border-accent/40'
                : 'text-primary border-primary/25 bg-primary-tint'
            }`}
          >
            4ᵗʰ Edition
          </span>
        )}
      </div>
      {showSubtitle && (
        <span className={`text-[11px] font-medium mt-1.5 truncate ${subColor}`}>
          4ᵗʰ International Conference · TAE Pune
        </span>
      )}
    </div>
  );
}
