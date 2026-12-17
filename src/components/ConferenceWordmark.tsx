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
  const subColor = variant === 'light' ? 'text-white/75' : 'text-text-subtle';
  const yearColor = variant === 'light' ? 'text-accent' : 'text-primary';

  const sizeClasses =
    size === 'sm'
      ? 'text-[16px] sm:text-[17px]'
      : size === 'lg'
        ? 'text-2xl sm:text-3xl'
        : 'text-lg';

  return (
    <div className="inline-flex flex-col leading-none select-none min-w-0">
      <div className="flex items-baseline gap-1.5">
        <span
          className={`font-display font-extrabold tracking-[-0.02em] whitespace-nowrap ${sizeClasses} ${titleColor}`}
        >
          ImCReTE <span className={yearColor}>2027</span>
        </span>
        {size !== 'sm' && (
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary border border-primary/25 bg-primary-tint px-1.5 py-0.5 rounded">
            4th Ed.
          </span>
        )}
      </div>
      {showSubtitle && (
        <span
          className={`text-[10px] font-semibold tracking-[0.12em] uppercase mt-1 truncate ${subColor}`}
        >
          4th International Conference &bull; TAE Pune
        </span>
      )}
    </div>
  );
}
