type IconProps = {
  className?: string;
};

export function GolfIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <line x1="14" y1="6" x2="14" y2="40" strokeLinecap="round" />
      <path d="M14 6 L32 12 L14 18 Z" fill="currentColor" stroke="none" />
      <ellipse cx="14" cy="42" rx="10" ry="2.5" />
    </svg>
  );
}

export function TennisIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <ellipse cx="19" cy="16" rx="11" ry="13" />
      <path d="M11 7c3 4 3 18 0 22M27 7c-3 4-3 18 0 22M9 12h20M9 14.5h20M9 17h20M9 19.5h20" strokeWidth={0.75} />
      <path d="M19 29v9" strokeLinecap="round" />
      <path d="M14.5 38h9" strokeLinecap="round" />
      <path d="M19 38v6" strokeLinecap="round" />
    </svg>
  );
}

export function FootballIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <circle cx="24" cy="22" r="14" />
      <path
        d="M24 14l5 4-2 6h-6l-2-6 5-4z"
        fill="currentColor"
        stroke="none"
      />
      <path d="M24 8v6M14.5 16.5l4.5 3M33.5 16.5L29 19.5M18 30l-2.5 6M30 30l2.5 6" />
      <ellipse cx="24" cy="40" rx="11" ry="2" />
    </svg>
  );
}

export function RestaurantIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <path d="M14 6v14a4 4 0 0 0 8 0V6M18 6v12M14 6v6M18 20v18" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M32 6c-3 0-5 3-5 7s2 7 5 7v18" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ClubHouseIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <path d="M8 22 24 9l16 13" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 20v18h24V20" strokeLinejoin="round" />
      <line x1="24" y1="38" x2="24" y2="26" />
      <line x1="18" y1="38" x2="18" y2="26" />
      <line x1="30" y1="38" x2="30" y2="26" />
      <rect x="21" y="29" width="6" height="9" />
    </svg>
  );
}

export function LeafIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <path d="M10 38C10 20 24 8 40 8c0 16-12 30-30 30Z" strokeLinejoin="round" />
      <path d="M10 38c6-10 14-18 24-24" strokeLinecap="round" />
    </svg>
  );
}

export function WheelchairIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <circle cx="22" cy="8" r="3" fill="currentColor" stroke="none" />
      <path d="M22 14v10l9 4M22 24h-7M22 14h-4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 24a10 10 0 1 0 9.5 13" strokeLinecap="round" />
      <path d="M31 28l4 12h6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function StarIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2.5l2.9 6.3 6.8.7-5.1 4.6 1.5 6.7L12 17.6l-6.1 3.2 1.5-6.7-5.1-4.6 6.8-.7L12 2.5z" />
    </svg>
  );
}

export function QuoteIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M0 24V14.4C0 6.4 4.8 1.2 12.8 0l1.6 3.6C9.2 5.2 6.8 8 6.8 12h7.6V24H0zm17.6 0V14.4c0-8 4.8-13.2 12.8-14.4L32 3.6c-5.2 1.6-7.6 4.4-7.6 8.4h7.6V24H17.6z" />
    </svg>
  );
}

export function CardIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <rect x="1.5" y="1.5" width="29" height="21" rx="2.5" />
      <line x1="1.5" y1="8" x2="30.5" y2="8" />
      <line x1="5" y1="16" x2="13" y2="16" strokeLinecap="round" />
    </svg>
  );
}

export function ClockIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 7v5l3.5 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PinIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <path d="M12 21s7-7.2 7-12.3A7 7 0 0 0 5 8.7C5 13.8 12 21 12 21Z" strokeLinejoin="round" />
      <circle cx="12" cy="8.7" r="2.6" />
    </svg>
  );
}

export function GoogleLogo({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.7 2.4 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.2C12.4 13.1 17.7 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.6c-.5 2.9-2.2 5.4-4.7 7l7.6 5.9c4.4-4.1 7-10.1 7-17.4z"
      />
      <path
        fill="#FBBC05"
        d="M10.5 19.4a14.5 14.5 0 0 0 0 9.2l-7.9 6.2a23.9 23.9 0 0 1 0-21.6l7.9 6.2z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.2 0 11.5-2 15.3-5.6l-7.6-5.9c-2.1 1.4-4.8 2.3-7.7 2.3-6.3 0-11.6-3.6-13.5-8.9l-7.9 6.2C6.5 42.6 14.6 48 24 48z"
      />
    </svg>
  );
}

export function WhatsAppIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.04 3C9.1 3 3.46 8.6 3.46 15.5c0 2.4.66 4.65 1.8 6.58L3 29l7.13-2.21a12.7 12.7 0 0 0 5.9 1.46h.01c6.95 0 12.59-5.6 12.59-12.5C28.63 8.6 22.99 3 16.04 3zm0 22.7h-.01c-1.84 0-3.65-.5-5.23-1.43l-.37-.22-4.23 1.31 1.34-4.13-.24-.38a10.27 10.27 0 0 1-1.6-5.35c0-5.66 4.6-10.27 10.35-10.27 2.77 0 5.36 1.08 7.32 3.04a10.2 10.2 0 0 1 3.03 7.27c0 5.66-4.61 10.27-10.36 10.27zm5.68-7.7c-.31-.16-1.83-.9-2.12-1-.28-.1-.49-.16-.69.16-.2.31-.79 1-.97 1.21-.18.21-.36.23-.67.08-.31-.16-1.3-.48-2.49-1.55-.92-.82-1.54-1.84-1.72-2.15-.18-.31-.02-.48.14-.63.14-.14.31-.36.47-.55.16-.18.21-.31.31-.52.1-.21.05-.39-.02-.55-.08-.16-.69-1.67-.95-2.29-.25-.6-.5-.52-.69-.53h-.59c-.2 0-.52.08-.8.39-.27.31-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.16.21 2.13 3.25 5.16 4.56.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.83-.75 2.08-1.47.26-.73.26-1.35.18-1.48-.08-.13-.28-.21-.59-.36z" />
    </svg>
  );
}
