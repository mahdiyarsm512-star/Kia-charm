interface LogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export function KiaCharmLogo({ variant = 'dark', size = 'md' }: LogoProps) {
  const primary = variant === 'light' ? '#f0dfb8' : '#1a1a1a';
  const accent = '#d4af5f';
  const boxSize = size === 'lg' ? 64 : size === 'md' ? 44 : 36;
  const titleSize = size === 'lg' ? 'text-4xl' : size === 'md' ? 'text-2xl' : 'text-lg';

  return (
    <div className="flex items-center gap-3 select-none" dir="ltr">
      <svg
        width={boxSize}
        height={boxSize}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2" y="2" width="60" height="60" rx="14" stroke={accent} strokeWidth="2.5" />
        <path
          d="M18 18 L18 46 M18 33 L34 18 M20.5 30.5 L35 46"
          stroke={primary}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="42" cy="25" r="7" stroke={accent} strokeWidth="3" />
        <path d="M40 36 L44 36 L47 46 L42.5 46 Z" fill={accent} />
      </svg>
      <div className="flex flex-col leading-none" dir="ltr">
        <span
          className={`font-display font-semibold tracking-[0.18em] ${titleSize}`}
          style={{ color: primary }}
        >
          KIA CHARM
        </span>
        <span
          className="text-[10px] tracking-luxe uppercase mt-1"
          style={{ color: accent }}
        >
          Fashion House
        </span>
      </div>
    </div>
  );
}
