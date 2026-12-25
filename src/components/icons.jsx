const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
};

export const EyeIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export const EarIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M6 9a6 6 0 1 1 12 0c0 3-2 4-3 6s-1 4-3.5 4A3.5 3.5 0 0 1 8 15.5" />
    <path d="M10 9a2 2 0 0 1 4 0c0 1.2-1 1.5-1.5 2.5" />
  </svg>
);

export const HandIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M9 11V5a1.5 1.5 0 0 1 3 0v5M12 10V4a1.5 1.5 0 0 1 3 0v6M15 10V6a1.5 1.5 0 0 1 3 0v7" />
    <path d="M9 11 7.2 9.2a1.5 1.5 0 0 0-2.1 2.1l3.6 3.6A6 6 0 0 0 12 18h1a5 5 0 0 0 5-5v-1" />
  </svg>
);

export const CheckIcon = ({ draw, ...p }) => (
  <svg {...base} strokeWidth={2.5} {...p}>
    <path d="m5 12 4.5 4.5L19 7" pathLength="1" className={draw ? 'draw-check' : undefined} />
  </svg>
);

export const MoonIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
  </svg>
);

export const SunIcon = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

export const WarningIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3 2.5 20h19L12 3Z" />
    <path d="M12 10v4M12 17.2v.01" />
  </svg>
);

export const STYLE_ICONS = { visual: EyeIcon, auditori: EarIcon, kinestetik: HandIcon };
