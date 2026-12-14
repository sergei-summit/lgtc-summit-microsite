/**
 * Thin-line icons for the hero feature list, copied from Summit-Landing-Pages
 * (Astro/src/components/ui.tsx, `Icon`) so the badges match /microsite.
 */
export type FeatureIconName = 'brain' | 'layers' | 'home' | 'compass' | 'calendar' | 'shield' | 'briefcase' | 'heart' | 'award' | 'idcard' | 'user' | 'sliders' | 'users' | 'barchart';

export function FeatureIcon({ name, className = 'h-4 w-4' }: { name: FeatureIconName; className?: string }) {
  const common = {
    className,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    viewBox: '0 0 24 24',
    'aria-hidden': true,
    focusable: 'false' as const,
  };
  switch (name) {
    case 'brain':
      return (
        <svg {...common}>
          <path d="M9.5 3A2.5 2.5 0 0 0 7 5.5 2.5 2.5 0 0 0 4.5 8c0 .9.5 1.7 1.2 2.1A2.6 2.6 0 0 0 4.5 12c0 1 .6 1.9 1.4 2.3-.3.4-.4.9-.4 1.4A2.8 2.8 0 0 0 8.3 18.5c.2 1.4 1.4 2.5 2.9 2.5.4 0 .8-.5.8-1V4c0-.6-.5-1-1.1-1z" />
          <path d="M14.5 3A2.5 2.5 0 0 1 17 5.5 2.5 2.5 0 0 1 19.5 8c0 .9-.5 1.7-1.2 2.1.7.4 1.2 1.1 1.2 1.9 0 1-.6 1.9-1.4 2.3.3.4.4.9.4 1.4a2.8 2.8 0 0 1-2.8 2.8c-.2 1.4-1.4 2.5-2.9 2.5-.4 0-.8-.5-.8-1V4c0-.6.5-1 1.1-1z" />
        </svg>
      );
    case 'layers':
      return (
        <svg {...common}>
          <path d="m12 3 9 5-9 5-9-5 9-5z" />
          <path d="m3 13 9 5 9-5" />
        </svg>
      );
    case 'home':
      return (
        <svg {...common}>
          <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9.5z" />
          <path d="M9.5 21v-6h5v6" />
        </svg>
      );
    case 'compass':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="m15.5 8.5-2 5-5 2 2-5 5-2z" />
        </svg>
      );
    case 'calendar':
      return (
        <svg {...common}>
          <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
          <path d="M3.5 10h17M8 3v4M16 3v4M8 14h3M13 14h3M8 17.5h3" />
        </svg>
      );
    case 'briefcase':
      return (
        <svg {...common}>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
        </svg>
      );
    case 'award':
      return (
        <svg {...common}>
          <circle cx="12" cy="9" r="6" />
          <path d="m8.5 13.9-1.5 7.1 5-3 5 3-1.5-7.1" />
        </svg>
      );
    case 'heart':
      return (
        <svg {...common}>
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
        </svg>
      );
    case 'idcard':
      return (
        <svg {...common}>
          <rect x="2.5" y="5" width="19" height="14" rx="2" />
          <circle cx="8.5" cy="11" r="2" />
          <path d="M5.5 16c.6-1.4 1.7-2 3-2s2.4.6 3 2M14 10h4.5M14 13.5h3" />
        </svg>
      );
    case 'user':
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4.5 20.5c1-3.6 4-5.5 7.5-5.5s6.5 1.9 7.5 5.5" />
        </svg>
      );
    case 'sliders':
      return (
        <svg {...common}>
          <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" />
          <circle cx="16" cy="6" r="2" />
          <circle cx="10" cy="12" r="2" />
          <circle cx="18" cy="18" r="2" />
        </svg>
      );
    case 'barchart':
      return (
        <svg {...common}>
          <path d="M4 20.5h16" />
          <rect x="5.5" y="13" width="3" height="5.5" rx="0.6" />
          <rect x="10.5" y="9" width="3" height="9.5" rx="0.6" />
          <rect x="15.5" y="4.5" width="3" height="14" rx="0.6" />
        </svg>
      );
    case 'users':
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3.5" />
          <path d="M2.5 20c.8-3.3 3.4-5 6.5-5s5.7 1.7 6.5 5" />
          <path d="M15.5 4.8a3.5 3.5 0 0 1 0 6.4M18 15.4c1.8.7 3 2.2 3.5 4.6" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...common}>
          <path d="M12 3 5 6v5.5c0 4.3 2.9 7.8 7 9.5 4.1-1.7 7-5.2 7-9.5V6l-7-3z" />
          <path d="m9 12 2 2 4-4.5" />
        </svg>
      );
  }
}
