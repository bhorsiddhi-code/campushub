import Logo from './Logo.jsx'
import { MAPS_URL, NAV_LINKS } from '../data/site.js'
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  MapPin,
  Sparkles,
} from './Icons.jsx'

const INVOLVED_LINKS = [
  { label: 'Student Activity Council', href: '#clubs' },
  { label: 'E-Cell & creator jams', href: '#clubs' },
  { label: 'Register for TECHNOVA 2026', href: '#discover' },
  { label: 'Browse the event directory', href: '#events' },
  { label: 'Host an event', href: '#departments' },
]

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-[#060a22]'

/*
 * Footer — dark midnight closer: glowing CTA panel, real MIT AOE branding,
 * sitemap columns, campus address and honest demo notes.
 */
export default function Footer() {
  return (
    <footer id="footer" className="relative isolate overflow-hidden bg-[#060a22] text-white">
      {/* Ambient backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_15%_0%,rgba(23,105,255,0.28),transparent_65%),radial-gradient(45%_45%_at_95%_25%,rgba(155,92,255,0.24),transparent_65%),radial-gradient(40%_40%_at_70%_100%,rgba(255,86,139,0.16),transparent_65%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-dot-grid-dark opacity-40 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]"
        aria-hidden="true"
      />

      <div className="container-x relative pb-10 pt-16 sm:pt-20">
        {/* ---------- CTA panel ---------- */}
        <div className="relative overflow-hidden rounded-[34px] border border-white/12 bg-[linear-gradient(118deg,#101b4f_0%,#1b2a86_36%,#6d3fe0_72%,#ff568b_130%)] px-6 py-10 shadow-[0_50px_110px_-44px_rgba(23,105,255,0.75)] sm:rounded-[40px] sm:px-10 sm:py-12 lg:px-14">
          <div
            className="pointer-events-none absolute inset-0 bg-dot-grid-dark opacity-40"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-24 -top-28 h-[340px] w-[340px] rounded-full border border-white/15"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-10 -top-14 h-[250px] w-[250px] rounded-full border border-dashed border-white/20"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-6 top-2 h-[180px] w-[180px] rounded-full bg-aqua/25 blur-[60px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 left-1/3 h-[260px] w-[260px] rounded-full bg-lime/15 blur-[80px]"
            aria-hidden="true"
          />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow eyebrow-dark">
                <Sparkles className="h-3.5 w-3.5 text-lime" />
                Your campus, your universe
              </span>
              <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[0.99] tracking-[-0.04em] text-white">
                Your next campus memory is one tap away.
              </h2>
              <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-white/72">
                Tech fests, cultural nights, hands-on workshops, match days and creator jams —
                your whole campus life lives in one orbit.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href="#discover"
                className={`group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-[0.95rem] font-semibold text-ink shadow-[0_20px_44px_-18px_rgba(6,10,34,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-lime hover:text-midnight ${focusRing}`}
              >
                Explore events
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#clubs"
                className={`btn-ghost !py-3.5 text-[0.95rem] ${focusRing}`}
              >
                Discover clubs
                <ArrowUpRight className="h-4 w-4 text-aqua" />
              </a>
            </div>
          </div>
        </div>

        {/* ---------- Columns ---------- */}
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-[1.45fr_0.65fr_0.85fr_1.05fr] lg:gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <Logo onDark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              CAMPUSVERSE is the event universe of MIT Academy of Engineering, Alandi, Pune — one
              place to discover what&rsquo;s happening, find your people and make every campus
              moment count.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href="https://mitaoe.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white/80 transition hover:border-aqua/50 hover:bg-white/[0.1] hover:text-white ${focusRing}`}
              >
                <Globe className="h-3.5 w-3.5 text-aqua" />
                mitaoe.ac.in
                <ArrowUpRight className="h-3.5 w-3.5 text-white/45" />
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white/80 transition hover:border-lime/50 hover:bg-white/[0.1] hover:text-white ${focusRing}`}
              >
                <MapPin className="h-3.5 w-3.5 text-lime" />
                Alandi, Pune
                <ArrowUpRight className="h-3.5 w-3.5 text-white/45" />
              </a>
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Footer — explore">
            <p className="font-display text-[0.7rem] font-bold uppercase tracking-[0.2em] text-white/40">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`inline-flex items-center gap-1.5 rounded-md text-sm text-white/70 transition-all duration-300 hover:translate-x-0.5 hover:text-white ${focusRing}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Get involved */}
          <nav aria-label="Footer — get involved">
            <p className="font-display text-[0.7rem] font-bold uppercase tracking-[0.2em] text-white/40">
              Get involved
            </p>
            <ul className="mt-4 space-y-2.5">
              {INVOLVED_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={`inline-flex items-start gap-1.5 rounded-md text-left text-sm text-white/70 transition-all duration-300 hover:translate-x-0.5 hover:text-white ${focusRing}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Visit */}
          <div className="col-span-2 lg:col-span-1">
            <p className="font-display text-[0.7rem] font-bold uppercase tracking-[0.2em] text-white/40">
              Visit us
            </p>
            <div className="mt-4 flex items-start gap-3">
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-elec to-grape text-white shadow-[0_10px_22px_-10px_rgba(23,105,255,0.9)]">
                <MapPin className="h-4 w-4" />
              </span>
              <address className="text-sm not-italic leading-relaxed text-white/70">
                MIT Academy of Engineering
                <br />
                Dehu Phata, Alandi (D), Tal. Khed
                <br />
                Dist. Pune – 412105
                <br />
                Maharashtra, India
              </address>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-white/45">
              MIT AOE&rsquo;s lush Alandi campus sits on the banks of the Indrayani river, a short
              drive from Pune.
            </p>
          </div>
        </div>

        {/* ---------- Bottom bar ---------- */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs leading-relaxed text-white/50 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © 2027 CAMPUSVERSE · MIT Academy of Engineering, Alandi, Pune. Made by students, for
            students.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p className="flex items-start gap-1.5">
              <span className="mt-[0.42em] h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
              <span>Demo experience · events, clubs &amp; counters are sample content</span>
            </p>
            <a
              href="#home"
              className={`inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-2 text-[0.7rem] font-semibold text-white/80 transition hover:border-white/30 hover:text-white ${focusRing}`}
            >
              Back to top
              <ArrowUpRight className="h-3.5 w-3.5 -rotate-45" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
