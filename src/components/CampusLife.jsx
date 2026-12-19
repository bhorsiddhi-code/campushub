import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { CAMPUS_GALLERY, MAPS_URL } from '../data/site.js'
import { ArrowRight, ArrowUpRight, Camera, MapPin } from './Icons.jsx'

/*
 * CampusLife — bento gallery of real MIT AOE campus photographs (stage
 * nights, robotics wins, fest crowds, sports, library, carnivals) plus a
 * gradient location tile pointing to Alandi, Pune.
 */
export default function CampusLife() {
  return (
    <section
      id="campus-life"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#f4f2ff_0%,#ffffff_38%,#f1eeff_100%)] section-pad"
    >
      {/* Backdrop */}
      <div
        className="pointer-events-none absolute -left-24 top-24 h-[420px] w-[420px] rounded-full bg-neon/15 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-10 h-[420px] w-[420px] rounded-full bg-elec/20 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Campus Life"
            title={
              <>
                Life between <span className="text-gradient">the lectures.</span>
              </>
            }
            description="Floodlit courts, packed auditoriums, palm-lined walks and last-minute plans — this is what MIT AOE looks like when the timetable stops."
          />

          <Reveal delay={140} className="shrink-0">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3 rounded-[22px] border border-white bg-white/85 px-4 py-3 shadow-[0_20px_44px_-30px_rgba(11,16,53,0.5)] backdrop-blur-xl">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-elec via-grape to-neon text-white shadow-[0_12px_24px_-10px_rgba(23,105,255,0.85)]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-slate/60">
                    Find us
                  </p>
                  <p className="mt-0.5 font-display text-[0.95rem] font-bold leading-tight text-ink">
                    Alandi, Pune · Maharashtra
                  </p>
                </div>
              </div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light group !py-3.5 text-sm"
              >
                Open in Maps
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Bento gallery */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[200px]">
          {CAMPUS_GALLERY.map((tile, i) => (
            <Reveal
              key={tile.src + tile.title}
              delay={(i % 4) * 80}
              className={`${tile.cls} min-h-0`}
            >
              <figure className="group relative h-full w-full overflow-hidden rounded-[26px] bg-midnight shadow-[0_30px_64px_-40px_rgba(11,16,53,0.75)] ring-1 ring-ink/[0.06]">
                <img
                  src={tile.src}
                  alt={`${tile.title} at MIT AOE, Alandi, Pune`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.08]"
                  style={{ objectPosition: tile.position ?? 'center' }}
                />
                <div
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,10,34,0.02)_30%,rgba(6,10,34,0.55)_68%,rgba(6,10,34,0.92)_100%)]"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 bg-[radial-gradient(70%_70%_at_85%_10%,rgba(32,197,232,0.28),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                />

                {tile.featured && (
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-void/45 px-3 py-1.5 text-[0.68rem] font-semibold text-white backdrop-blur-md">
                    <Camera className="h-3.5 w-3.5 text-lime" />
                    Campus in focus
                  </span>
                )}

                <figcaption className="absolute inset-x-0 bottom-0 z-10 p-5">
                  <p
                    className={`font-display font-bold leading-tight tracking-[-0.02em] text-white ${
                      tile.featured ? 'text-[clamp(1.4rem,2.3vw,2rem)]' : 'text-[1.02rem]'
                    }`}
                  >
                    {tile.title}
                  </p>
                  <p
                    className={`mt-1 text-white/72 ${
                      tile.featured
                        ? 'max-w-md text-[0.9rem] leading-relaxed'
                        : 'line-clamp-2 text-[0.8rem]'
                    }`}
                  >
                    {tile.text}
                  </p>
                  {tile.featured && (
                    <a
                      href="#discover"
                      className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[0.8rem] font-semibold text-ink transition-all duration-300 hover:bg-lime hover:text-midnight"
                    >
                      Jump into the action
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </figcaption>
              </figure>
            </Reveal>
          ))}

          {/* Location / CTA tile completes the 4 × 3 bento */}
          <Reveal delay={160} className="sm:col-span-2">
            <div className="group relative flex h-full min-h-[200px] flex-col justify-between gap-4 overflow-hidden rounded-[26px] bg-[linear-gradient(130deg,#0d1745_0%,#1769ff_42%,#9b5cff_78%,#ff568b_128%)] p-5 text-white shadow-[0_34px_70px_-34px_rgba(23,105,255,0.85)] sm:p-6">
              <div
                className="pointer-events-none absolute inset-0 bg-dot-grid-dark opacity-45"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-14 -top-16 h-48 w-48 rounded-full border border-white/20"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-4 -top-8 h-32 w-32 rounded-full border border-dashed border-white/25"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-20 -left-10 h-44 w-44 rounded-full bg-lime/25 blur-[60px]"
                aria-hidden="true"
              />

              <div className="relative flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/12 px-3 py-1.5 font-display text-[0.64rem] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                  <MapPin className="h-3.5 w-3.5 text-lime" />
                  Alandi, Pune
                </span>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open MIT AOE campus in Google Maps"
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur-md transition-all duration-300 hover:rotate-45 hover:bg-lime hover:text-midnight"
                >
                  <ArrowUpRight className="h-[18px] w-[18px]" />
                </a>
              </div>

              <div className="relative">
                <p className="max-w-md font-display text-[clamp(1.2rem,1.9vw,1.6rem)] font-bold leading-[1.08] tracking-[-0.03em]">
                  Somewhere between a lecture and a late-night chai, campus happens.
                </p>
                <a
                  href="#discover"
                  className="mt-3.5 inline-flex items-center gap-1.5 text-sm font-semibold text-lime transition-colors duration-300 hover:text-white"
                >
                  Find your next moment
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
