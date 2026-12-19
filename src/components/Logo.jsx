/*
 * Logo — the actual MIT AOE logo (official SVG lockup) paired with
 * CAMPUSVERSE branding. `onDark` swaps to the white MIT AOE mark.
 *
 * Mobile: compact stacked lockup (mark above the wordmark) so the navbar
 * never overflows on small phones. Tablet and up: horizontal lockup with a
 * hairline divider and tagline.
 */
export default function Logo({ onDark = true, className = '', imgClassName = '' }) {
  return (
    <a
      href="#home"
      aria-label="CAMPUSVERSE at MIT Academy of Engineering — back to top"
      className={`group inline-flex shrink-0 flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-3 ${className}`}
    >
      <img
        src={onDark ? '/brand/mit-aoe-logo-white.svg' : '/brand/mit-aoe-logo.svg'}
        alt="MIT Academy of Engineering (MIT AOE) logo"
        width="245"
        height="37"
        className={`h-[22px] w-auto transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:h-8 ${imgClassName}`}
      />
      <span
        aria-hidden="true"
        className={`hidden h-8 w-px shrink-0 sm:block ${onDark ? 'bg-white/20' : 'bg-ink/15'}`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[0.7rem] font-bold leading-none tracking-[0.14em] sm:text-[1.26rem] sm:tracking-[0.015em] ${
            onDark ? 'text-white' : 'text-ink'
          }`}
        >
          CAMPUS
          <span className={onDark ? 'text-gradient-cool' : 'text-gradient'}>VERSE</span>
        </span>
        <span
          className={`mt-1 hidden text-[0.5rem] font-semibold uppercase tracking-[0.24em] sm:block ${
            onDark ? 'text-white/50' : 'text-slate/70'
          }`}
        >
          The campus event universe
        </span>
      </span>
    </a>
  )
}
