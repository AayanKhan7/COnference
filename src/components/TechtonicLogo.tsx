interface TechtonicLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  showSubtitle?: boolean;
  variant?: 'light' | 'dark';
}

export function TechtonicLogo({
  size = 'md',
  showWordmark = true,
  showSubtitle = true,
  variant = 'dark',
}: TechtonicLogoProps) {
  const iconDimension = size === 'sm' ? 30 : size === 'lg' ? 44 : 38;
  const titleColor = variant === 'light' ? 'text-white' : 'text-secondary';
  const subColor = variant === 'light' ? 'text-white/75' : 'text-text-subtle';

  return (
    <div className="inline-flex items-center gap-2 sm:gap-2.5 select-none min-w-0">
      <svg
        width={iconDimension}
        height={iconDimension}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer octagonal institutional shield */}
        <path
          d="M24 3L41 10.5V25.5C41 35.1 33.6 42.2 24 45C14.4 42.2 7 35.1 7 25.5V10.5L24 3Z"
          fill={variant === 'light' ? '#163554' : '#0F2942'}
          stroke="#C59324"
          strokeWidth="1.6"
        />
        {/* Inner crimson crest field */}
        <path
          d="M24 7.5L36.8 13.2V25.2C36.8 32.5 31.2 38.1 24 40.5C16.8 38.1 11.2 32.5 11.2 25.2V13.2L24 7.5Z"
          fill="#B70E2B"
        />
        {/* Cognitive / engineering geometric lattice */}
        <path
          d="M17 17.5H31M24 17.5V31.5M18.5 23.5L24 17.5L29.5 23.5"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="17" cy="17.5" r="2" fill="#FCC823" />
        <circle cx="31" cy="17.5" r="2" fill="#FCC823" />
        <circle cx="24" cy="31.5" r="2.2" fill="#FFFFFF" />
      </svg>

      {showWordmark && (
        <div className="flex flex-col leading-none min-w-0">
          <span
            className={`font-display font-bold tracking-tight whitespace-nowrap ${
              size === 'sm' ? 'text-[15px] sm:text-base' : size === 'lg' ? 'text-xl' : 'text-[17px]'
            } ${titleColor}`}
          >
            TECHTONIC <span className="text-primary font-extrabold">2027</span>
          </span>
          {showSubtitle && (
            <span
              className={`hidden sm:block text-[10px] font-medium tracking-wider uppercase mt-0.5 truncate ${subColor}`}
            >
              TAE International Conference
            </span>
          )}
        </div>
      )}
    </div>
  );
}
