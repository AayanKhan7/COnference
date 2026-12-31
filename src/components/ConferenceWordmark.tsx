interface ConferenceWordmarkProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  variant?: 'light' | 'dark';
}

/**
 * Editorial typographic identity for ImCReTE 2027 (no invented conference crest/logo).
 */
export function ConferenceWordmark({
  size = 'md',
  showSubtitle = true,
  variant = 'dark',
}: ConferenceWordmarkProps) {
  const titleColor = variant === 'light' ? 'text-white' : 'text-secondary';
  const subColor = variant === 'light' ? 'text-white/70' : 'text-text-subtle';
  const yearColor = variant === 'light' ? 'text-accent' : 'text-primary';

  const sizeClasses =
    size === 'sm'
      ? 'text-xl sm:text-[1.35rem]'
      : size === 'lg'
        ? 'text-2xl sm:text-3xl'
        : 'text-xl';

  return (
    <div className="inline-flex flex-col leading-none select-none min-w-0">
      <div className="flex items-baseline gap-2.5">
        <span
          className={`font-display font-semibold tracking-[-0.028em] whitespace-nowrap ${sizeClasses} ${titleColor}`}
        >
          ImCReTE{' '}
          <span className={`font-normal italic ${yearColor}`}>2027</span>
        </span>
        {size !== 'sm' && (
          <span
            className={`text-[11px] font-semibold tracking-[0.04em] uppercase px-2 py-0.5 border ${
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
        <span className={`text-[11px] font-medium tracking-[0.015em] mt-1.5 truncate ${subColor}`}>
          4ᵗʰ International Conference · TAE Pune
        </span>
      )}
    </div>
  );
}
