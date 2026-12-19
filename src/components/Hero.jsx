import Counter from './Counter.jsx'
import HeroVisual from './HeroVisual.jsx'
import { STATS } from '../data/site.js'
import { ArrowRight, ArrowUpRight, MapPin, Sparkles } from './Icons.jsx'

/* Deterministic star field so the SSR/CSR markup is stable across renders */
function makeStars(count) {
  let seed = 19
  const rnd = () => {
    seed = (seed * 48271) % 2147483647
    return seed / 2147483647
  }
  return Array.from({ length: count }, (_, id) => ({
    id,
    left: `${(rnd() * 100).toFixed(2)}%`,
    top: `${(rnd() * 86).toFixed(2)}%`,
    size: `${(1 + rnd() * 2.2).toFixed(2)}px`,
    dur: `${(2.6 + rnd() * 4.2).toFixed(2)}s`,
    delay: `${(-rnd() * 5).toFixed(2)}s`,
  }))
}
const STARS = makeStars(54)

export default function Hero({ onOpenEvent }) {
  return (
    <section id="home" className="hero">
      {/* ---------- Backdrop layers ---------- */}
      <div className="hero-floor" aria-hidden="true" />
      <div
        className="hero-aurora h-[520px] w-[520px]"
        style={{ right: '-8%', top: '-14%', background: 'radial-gradient(circle, rgba(23,105,255,0.6), transparent 68%)' }}
        aria-hidden="true"
      />
      <div
        className="hero-aurora h-[460px] w-[460px]"
        style={{
          left: '28%',
          top: '22%',
          background: 'radial-gradient(circle, rgba(155,92,255,0.42), transparent 68%)',
          animationDelay: '-6s',
        }}
        aria-hidden="true"
      />
      <div
        className="hero-aurora h-[360px] w-[360px]"
        style={{
          right: '2%',
          bottom: '2%',
          background: 'radial-gradient(circle, rgba(255,86,139,0.34), transparent 68%)',
          animationDelay: '-11s',
        }}
        aria-hidden="true"
      />
      {STARS.map((s) => (
        <span
          key={s.id}
          className="hero-star"
          style={{ left: s.left, top: s.top, width: s.size, height: s.size, '--dur': s.dur, '--delay': s.delay }}
          aria-hidden="true"
        />
      ))}

      {/* ---------- Content ---------- */}
      <div className="container-x relative z-10 grid items-center gap-12 pb-16 pt-[calc(70px+2.5rem)] sm:pt-[calc(70px+3.5rem)] lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:gap-4 lg:pb-20 lg:pt-[calc(70px+3rem)] xl:gap-8 xl:pt-[calc(80px+3rem)]">
        {/* Left: message */}
        <div className="relative z-20 max-w-[640px]">
          <a
            href="#campus-life"
            className="hero-rise eyebrow eyebrow-dark max-w-full !normal-case !tracking-[0.08em]"
            style={{ '--delay': '40ms' }}
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
            </span>
            <MapPin className="h-3.5 w-3.5 shrink-0 text-aqua" />
            <span className="truncate">
              MIT Academy of Engineering <span className="mx-1.5 text-white/30">·</span> Alandi, Pune
            </span>
          </a>

          <h1
            className="hero-rise mt-6 font-display text-[clamp(2.85rem,5.9vw,5.4rem)] font-bold leading-[0.93] tracking-[-0.045em] text-white sm:mt-7"
            style={{ '--delay': '130ms' }}
          >
            Your Campus.
            <br />
            Your{' '}
            <span className="relative inline-block">
              <span className="text-gradient-hero drop-shadow-[0_0_38px_rgba(155,92,255,0.45)]">
                Universe
              </span>
              <span className="text-white">.</span>
              <svg
                className="absolute -bottom-2 left-0 h-3 w-full sm:-bottom-3"
                viewBox="0 0 300 14"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="hero-underline" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#20c5e8" />
                    <stop offset="0.5" stopColor="#9b5cff" />
                    <stop offset="1" stopColor="#ff568b" />
                  </linearGradient>
                </defs>
                <path
                  d="M4 10C74 3 198 2 296 8"
                  stroke="url(#hero-underline)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p
            className="hero-rise mt-7 max-w-[34rem] text-[1.02rem] leading-[1.75] text-white/72 sm:mt-8 sm:text-[1.11rem]"
            style={{ '--delay': '230ms' }}
          >
            From hackathons to cultural nights, discover everything happening at MIT AOE. Find
            your community, explore opportunities and make every campus moment count.
          </p>

          <div
            className="hero-rise mt-8 flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center"
            style={{ '--delay': '330ms' }}
          >
            <a href="#discover" className="btn-primary group !pr-2.5 text-[0.98rem]">
              <span>Explore What&rsquo;s Happening</span>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/20 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <ArrowUpRight className="h-4.5 w-4.5" />
              </span>
            </a>
            <a href="#clubs" className="btn-ghost group text-[0.98rem]">
              <Sparkles className="h-4.5 w-4.5 text-lime" />
              <span>Discover Our Clubs</span>
              <ArrowRight className="h-4 w-4 text-white/60 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-aqua" />
            </a>
          </div>

          {/* Animated statistics */}
          <dl
            className="hero-rise relative mt-10 grid max-w-[580px] grid-cols-3 gap-0 overflow-hidden rounded-[26px] border border-white/12 bg-white/[0.055] p-1.5 backdrop-blur-xl sm:mt-12"
            style={{ '--delay': '440ms' }}
          >
            <span
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-aqua/80 to-transparent"
              aria-hidden="true"
            />
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`relative px-3.5 py-4 sm:px-5 sm:py-5 ${i > 0 ? 'border-l border-white/10' : ''}`}
                title={stat.sub}
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="font-display text-[clamp(1.65rem,3vw,2.45rem)] font-bold leading-none tracking-[-0.03em] text-white">
                    <Counter to={stat.value} suffix={stat.suffix} />
                  </span>
                  <span
                    className="mt-3 flex items-center gap-1.5 text-[0.74rem] font-medium leading-tight text-white/72 sm:text-[0.82rem]"
                    aria-hidden="true"
                  >
                    <span
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                        i === 0 ? 'bg-aqua' : i === 1 ? 'bg-neon' : 'bg-lime'
                      }`}
                    />
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: 3D universe stage */}
        <div className="hero-rise relative" style={{ '--delay': '260ms' }}>
          <HeroVisual onOpenEvent={onOpenEvent} />
        </div>
      </div>
    </section>
  )
}
