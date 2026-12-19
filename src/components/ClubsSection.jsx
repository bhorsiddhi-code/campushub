import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { CLUBS } from '../data/site.js'
import { ArrowUpRight, ICON_MAP, Sparkles, Users } from './Icons.jsx'

const CLUB_CATEGORIES = ['Technology', 'Creativity', 'Cultural', 'Sports', 'Innovation']

function ClubCard({ club, onExplore }) {
  const Icon = ICON_MAP[club.icon] ?? Sparkles
  const iconTone = club.category === 'Sports' ? 'text-midnight' : 'text-white'

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.05] p-2.5 backdrop-blur-xl transition-all duration-500 ease-out hover:-translate-y-2 hover:border-white/25 hover:bg-white/[0.08] hover:shadow-[0_44px_90px_-40px_rgba(23,105,255,0.8)]">
      {/* Hover aura tinted per club */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-60 w-60 -translate-x-1/2 rounded-full opacity-0 blur-[70px] transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: club.tint }}
        aria-hidden="true"
      />

      {/* Photo */}
      <div className="relative aspect-[16/11] overflow-hidden rounded-[22px] bg-midnight">
        <img
          src={club.photo}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-[1.08]"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,10,34,0.28)_0%,rgba(6,10,34,0.05)_38%,rgba(6,10,34,0.9)_100%)]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `linear-gradient(160deg, transparent 35%, ${club.tint} 130%)`,
          }}
          aria-hidden="true"
        />

        <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-2.5 py-1 font-display text-[0.64rem] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md">
          {club.category}
        </span>
        <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-void/50 px-2.5 py-1 text-[0.68rem] font-semibold text-white/90 backdrop-blur-md">
          <Users className="h-3 w-3 text-lime" />
          {club.members}
        </span>

        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="font-display text-[1.42rem] font-bold leading-none tracking-[-0.025em] text-white">
              {club.name}
            </p>
            <p className="mt-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-aqua">
              {club.full}
            </p>
          </div>
          <span
            className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${club.accent} ${iconTone} shadow-[0_14px_28px_-12px_rgba(0,0,0,0.8)] ring-1 ring-white/25 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110`}
          >
            <Icon className="h-5 w-5" />
          </span>
        </div>
      </div>

      {/* Copy */}
      <div className="relative flex flex-1 flex-col px-3 pb-3 pt-4">
        <p className="flex-1 text-[0.92rem] leading-relaxed text-white/68">{club.tagline}</p>
        <button
          type="button"
          onClick={() => onExplore(club)}
          className="mt-5 inline-flex w-full items-center justify-between gap-2 rounded-full border border-white/12 bg-white/[0.06] py-2.5 pl-4 pr-2.5 text-[0.82rem] font-semibold text-white transition-all duration-300 hover:border-lime/40 hover:bg-white/[0.12]"
        >
          <span>See their events</span>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-lime transition-all duration-300 group-hover:bg-lime group-hover:text-midnight">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </button>
      </div>
    </article>
  )
}

/*
 * ClubsSection — dark, glassy stretch showcasing student communities with
 * real campus photography. "See their events" pre-filters the directory.
 */
export default function ClubsSection({ onExploreClub }) {
  return (
    <section id="clubs" className="clubs-section section-pad">
      {/* Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-dot-grid-dark opacity-50 [mask-image:radial-gradient(72%_64%_at_50%_36%,#000_15%,transparent_100%)]"
        aria-hidden="true"
      />
      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            dark
            eyebrow="Clubs & Communities"
            title={
              <>
                Find your people.
                <br />
                <span className="text-gradient-hero">Build your thing.</span>
              </>
            }
            description="48+ student-led clubs across technology, creativity, culture, sport and innovation. Meet the crews who turn ordinary weeks into stories worth telling."
          />

          <Reveal delay={140} className="shrink-0 lg:max-w-[300px]">
            <div className="rounded-[26px] border border-white/12 bg-white/[0.05] p-5 backdrop-blur-xl">
              <p className="text-[0.66rem] font-bold uppercase tracking-[0.2em] text-white/45">
                Find your lane
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {CLUB_CATEGORIES.map((c, i) => (
                  <span
                    key={c}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.76rem] font-semibold ${
                      [
                        'bg-elec/20 text-[#9cc2ff] ring-1 ring-elec/30',
                        'bg-neon/15 text-[#ff9cb9] ring-1 ring-neon/30',
                        'bg-grape/20 text-[#cdb4ff] ring-1 ring-grape/30',
                        'bg-lime/15 text-lime ring-1 ring-lime/30',
                        'bg-aqua/15 text-[#8ce4f7] ring-1 ring-aqua/30',
                      ][i]
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {c}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-white/50">
                Not sure where you fit? Every club welcomes first-years — just show up to a
                meetup.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Club grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {CLUBS.map((club, i) => (
            <Reveal key={club.name} delay={(i % 3) * 90} className="h-full">
              <ClubCard club={club} onExplore={onExploreClub} />
            </Reveal>
          ))}
        </div>

        {/* Closing note */}
        <Reveal className="mt-10 flex flex-col items-center justify-between gap-4 rounded-[26px] border border-white/10 bg-white/[0.04] px-6 py-5 text-center sm:flex-row sm:text-left">
          <p className="text-sm leading-relaxed text-white/65">
            <span className="font-semibold text-white">Want to start something new?</span> Pitch a
            club, find a faculty mentor and make it official with the Student Activity Council.
          </p>
          <a
            href="#discover"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-lime/35 bg-lime/10 px-4 py-2.5 text-sm font-semibold text-lime transition hover:bg-lime hover:text-midnight"
          >
            See club events
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
