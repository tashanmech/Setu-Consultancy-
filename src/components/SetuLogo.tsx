interface SetuLogoProps {
  variant?: 'light' | 'dark';
}

export function SetuLogo({ variant = 'dark' }: SetuLogoProps) {
  const isLight = variant === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="30"
        height="24"
        viewBox="0 0 30 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Minimal architectural bridge arch connecting two pillars */}
        <path
          d="M2.5 18.5C6.2 9.2 10.6 5.5 15 5.5C19.4 5.5 23.8 9.2 27.5 18.5"
          stroke="#EA580C"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <line
          x1="2"
          y1="14.2"
          x2="28"
          y2="14.2"
          stroke={isLight ? '#FFFFFF' : '#0F172A'}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="8.5"
          y1="9.2"
          x2="8.5"
          y2="18.5"
          stroke={isLight ? '#94A3B8' : '#475569'}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <line
          x1="15"
          y1="5.8"
          x2="15"
          y2="18.5"
          stroke={isLight ? '#94A3B8' : '#475569'}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <line
          x1="21.5"
          y1="9.2"
          x2="21.5"
          y2="18.5"
          stroke={isLight ? '#94A3B8' : '#475569'}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`text-lg font-bold tracking-tight ${
          isLight ? 'text-white' : 'text-[#0F172A]'
        }`}
      >
        Setu Consultancy
      </span>
    </span>
  );
}
