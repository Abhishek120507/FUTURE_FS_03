/**
 * Signature motif: a rising steam wisp. It appears behind the hero cup,
 * and a flattened version becomes the section divider throughout the site —
 * tying every seam of the page back to "freshly brewed."
 */
export function SteamWisp({ className = '', delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg
      viewBox="0 0 40 90"
      className={className}
      style={{ animation: `steam-rise 4.5s ${delay}s ease-in-out infinite` }}
      aria-hidden="true"
    >
      <path
        d="M20 88C20 88 8 70 20 55C32 40 12 28 20 12C24 5 20 2 20 2"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />
    </svg>
  );
}

export function SectionDivider({ flip = false, tone = 'cream' }: { flip?: boolean; tone?: 'cream' | 'beige' }) {
  const fill = tone === 'cream' ? '#FFF8E7' : '#F5E6CC';
  return (
    <div className={`relative -mb-px block w-full overflow-hidden leading-[0] ${flip ? 'rotate-180' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 1200 60" className="h-10 w-full sm:h-14" preserveAspectRatio="none">
        <path
          d="M0,30 C150,60 200,0 350,20 C500,40 550,5 700,25 C850,45 900,10 1050,25 C1150,35 1180,20 1200,25 L1200,60 L0,60 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
