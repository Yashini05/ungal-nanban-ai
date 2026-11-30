export function Logo({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--brand-pink)" />
          <stop offset="1" stopColor="var(--brand-purple)" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#lg)" />
      <path d="M16 22a8 8 0 0 1 8-8h16a8 8 0 0 1 8 8v12a8 8 0 0 1-8 8h-9l-8 7v-7a7 7 0 0 1-7-7z" fill="white" opacity="0.95" />
      <rect x="23" y="24" width="3" height="8" rx="1.5" fill="var(--brand-purple)" />
      <rect x="29" y="20" width="3" height="16" rx="1.5" fill="var(--brand-pink)" />
      <rect x="35" y="23" width="3" height="10" rx="1.5" fill="var(--brand-purple)" />
      <rect x="41" y="26" width="3" height="4" rx="1.5" fill="var(--brand-pink)" />
    </svg>
  );
}
