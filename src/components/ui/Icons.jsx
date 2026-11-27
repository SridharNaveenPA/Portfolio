/**
 * Inline SVG icon components — no external icon library needed.
 * All icons are lightweight, stroke-based, and consistent in style.
 */

const baseProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  viewBox: '0 0 24 24',
  xmlns: 'http://www.w3.org/2000/svg',
  'aria-hidden': 'true',
};

export const ArrowRight = (props) => (
  <svg {...baseProps} {...props}>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

export const ArrowUp = (props) => (
  <svg {...baseProps} {...props}>
    <path d="M12 19V5" />
    <path d="m5 12 7-7 7 7" />
  </svg>
);

export const ArrowDown = (props) => (
  <svg {...baseProps} {...props}>
    <path d="M12 5v14" />
    <path d="m19 12-7 7-7-7" />
  </svg>
);

export const Close = (props) => (
  <svg {...baseProps} {...props}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

export const Play = (props) => (
  <svg {...baseProps} fill="currentColor" stroke="none" {...props}>
    <path d="M6.3 4.5a1 1 0 0 1 1.53-.84l10.9 6.94a1 1 0 0 1 0 1.68l-10.9 6.94a1 1 0 0 1-1.53-.84V4.5Z" />
  </svg>
);

export const VolumeOn = (props) => (
  <svg {...baseProps} {...props}>
    <path d="M11 5 6 9H3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h3l5 4V5Z" />
    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
    <path d="M18.5 5.5a9 9 0 0 1 0 13" />
  </svg>
);

export const VolumeOff = (props) => (
  <svg {...baseProps} {...props}>
    <path d="M11 5 6 9H3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h3l5 4V5Z" />
    <path d="m16 9 5 5" />
    <path d="m21 9-5 5" />
  </svg>
);

export const Instagram = (props) => (
  <svg {...baseProps} {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
    <path d="M17.5 6.5h.01" />
  </svg>
);

export const Mail = (props) => (
  <svg {...baseProps} {...props}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m2 7 10 6L22 7" />
  </svg>
);

export const WhatsApp = (props) => (
  <svg {...baseProps} {...props}>
    <path d="M3 21l1.65-4.95A8.5 8.5 0 1 1 12 20.5c-1.3 0-2.54-.3-3.65-.85L3 21Z" />
    <path d="M9 9.5c.5 2.5 3 5 5.5 5.5l1-1.5 2 1c-.5 1.5-2 2-3.5 1.5-3-1-6-4-7-7-.5-1.5 0-3 1.5-3.5l1 2-1 1.5Z" fill="currentColor" stroke="none" />
  </svg>
);
