import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import FeaturedEvent from './FeaturedEvent.jsx'
import EventCard from './EventCard.jsx'
import { CATEGORIES, categoryLabel, categoryMeta } from '../lib/categories.js'
import { Calendar, Check, RotateCcw, Search, Sparkles, X } from './Icons.jsx'

/*
 * DiscoverSection — the light "off-white + lavender" stretch of the page:
 * a bold heading, the featured event spotlight (TECHNOVA 2026) and the
 * searchable, category-filterable event directory (#events).
 */
export default function DiscoverSection({
  filtered,
  total,
  query,
  onQueryChange,
  category,
  onCategoryChange,
  counts,
  onClear,
  isFiltered,
  searchRef,
  flags,
  onOpenEvent,
  onToggleInterested,
  onToggleBookmark,
  onRegister,
  featured,
  featuredCounts,
  featuredRegistered,
  featuredInterested,
}) {
  return (
    <section
      id="discover"
      className="relative isolate scroll-mt-0 overflow-hidden bg-[linear-gradient(180deg,#f7f8fd_0%,#f0edff_44%,#f7f8fd_100%)]"
    >
      {/* Backdrop layers */}
      <div
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-70 [mask-image:radial-gradient(75%_60%_at_50%_20%,#000_20%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 top-40 h-[420px] w-[420px] rounded-full bg-aqua/20 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-28 top-[30%] h-[460px] w-[460px] rounded-full bg-grape/25 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-20 bottom-10 h-[380px] w-[380px] rounded-full bg-neon/15 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-x section-pad relative">
        {/* Heading row */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Discover"
            title={
              <>
                Find your next{' '}
                <span className="text-gradient">campus moment.</span>
              </>
            }
            description="From the flagship tech fest to dance nights, design jams and match days — browse everything coming up at MIT AOE, save what catches your eye and register in a tap."
          />

          <Reveal delay={140} className="shrink-0">
            <div className="flex items-center gap-3 rounded-[24px] border border-white bg-white/80 p-3 pr-5 shadow-[0_20px_44px_-28px_rgba(23,105,255,0.55)] backdrop-blur-xl">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-elec via-grape to-neon text-white shadow-[0_12px_26px_-10px_rgba(23,105,255,0.85)]">
                <Calendar className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-[0.92rem] font-bold leading-tight text-ink">
                  {total} events on the radar
                </p>
                <p className="mt-0.5 text-xs text-slate">
                  Curated picks · Feb – Mar 2027
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Featured event — TECHNOVA 2026 */}
        <Reveal delay={80} className="mt-10 sm:mt-12">
          <FeaturedEvent
            event={featured}
            counts={featuredCounts}
            isRegistered={featuredRegistered}
            isInterested={featuredInterested}
            onExplore={onOpenEvent}
            onRegister={onRegister}
            onToggleInterested={onToggleInterested}
          />
        </Reveal>

        {/* Event directory */}
        <div id="events" className="mt-20 sm:mt-24">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
            <Reveal className="max-w-2xl">
              <span className="eyebrow eyebrow-light">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-elec to-neon" />
                Event directory
              </span>
              <h3 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.85rem)] font-bold leading-[1.02] tracking-[-0.04em] text-ink">
                Upcoming <span className="text-gradient">events</span>
              </h3>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-slate" aria-live="polite">
                {isFiltered ? (
                  <>
                    Showing <b className="font-semibold text-ink">{filtered.length}</b> of {total}{' '}
                    events
                    {category !== 'All' && (
                      <>
                        {' '}
                        in <b className="font-semibold text-ink">{category}</b>
                      </>
                    )}
                    {query.trim() && (
                      <>
                        {' '}
                        for <b className="font-semibold text-ink">&ldquo;{query.trim()}&rdquo;</b>
                      </>
                    )}
                    .
                  </>
                ) : (
                  <>
                    Every fest, sprint, workshop and showcase in one place — tap any card for
                    details, save favourites and register in a tap.
                  </>
                )}
              </p>
            </Reveal>
          </div>

          {/* Toolbar */}
          <Reveal delay={80} className="mt-7">
            <div className="rounded-[28px] border border-white bg-white/85 p-3 shadow-[0_26px_60px_-40px_rgba(11,16,53,0.45)] backdrop-blur-xl sm:p-4">
              <div className="flex items-center gap-3">
                {/* Search */}
                <label className="group relative flex h-12 w-full flex-1 items-center gap-3 rounded-full border border-line bg-mist px-4 transition-all duration-300 focus-within:border-elec/50 focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(23,105,255,0.1)] sm:px-5 lg:max-w-[460px]">
                  <Search className="h-[18px] w-[18px] shrink-0 text-slate/60 transition-colors group-focus-within:text-elec" />
                  <span className="sr-only">
                    Search events by name, category, club or venue
                  </span>
                  <input
                    ref={searchRef}
                    type="search"
                    value={query}
                    onChange={(e) => onQueryChange(e.target.value)}
                    placeholder="Search name, category, club, venue…"
                    className="h-full min-w-0 flex-1 bg-transparent text-[0.92rem] font-medium text-ink outline-none placeholder:font-normal placeholder:text-slate/55 [&::-webkit-search-cancel-button]:hidden"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => onQueryChange('')}
                      aria-label="Clear search"
                      className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink/10 text-slate transition hover:bg-ink hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </label>

                <span className="ml-auto hidden shrink-0 items-center gap-2 pr-2 text-xs font-medium text-slate/70 xl:inline-flex">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-elec/50" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-elec" />
                  </span>
                  Instant filtering · no reload
                </span>
              </div>

              {/* Category pills */}
              <div
                role="group"
                aria-label="Filter events by category"
                className="no-scrollbar -mx-1 mt-3 flex items-center gap-1.5 overflow-x-auto border-t border-line/70 px-1 pb-0.5 pt-3 md:flex-wrap"
              >
                {CATEGORIES.map((cat) => {
                  const meta = categoryMeta(cat)
                  const Icon = meta.icon
                  const active = category === cat
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => onCategoryChange(cat)}
                      aria-pressed={active}
                      className={`inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-[0.83rem] font-semibold transition-all duration-300 ${
                        active
                          ? meta.tabActive
                          : 'text-slate hover:bg-lav hover:text-ink'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {categoryLabel(cat)}
                      <span
                        className={`ml-0.5 grid h-5 min-w-5 place-items-center rounded-full px-1 text-[0.65rem] font-bold ${
                          active ? 'bg-white/25 text-current' : 'bg-ink/[0.06] text-slate'
                        }`}
                      >
                        {counts[cat] ?? 0}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </Reveal>

          {/* Cards / empty state */}
          {filtered.length > 0 ? (
            <div className="mt-7 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((event, i) => (
                <Reveal key={event.id} delay={(i % 3) * 90} className="h-full">
                  <EventCard
                    event={event}
                    isInterested={Boolean(flags[event.id]?.interested)}
                    isRegistered={Boolean(flags[event.id]?.registered)}
                    isBookmarked={Boolean(flags[event.id]?.bookmarked)}
                    onOpen={onOpenEvent}
                    onToggleInterested={onToggleInterested}
                    onToggleBookmark={onToggleBookmark}
                  />
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal className="mt-7">
              <div className="relative overflow-hidden rounded-[30px] border border-dashed border-elec/25 bg-white/75 px-6 py-14 text-center backdrop-blur-xl">
                <div
                  className="pointer-events-none absolute -top-20 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-grape/25 blur-[80px]"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-24 right-6 h-52 w-52 rounded-full bg-aqua/20 blur-[80px]"
                  aria-hidden="true"
                />
                <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-[22px] bg-gradient-to-br from-elec via-grape to-neon text-white shadow-[0_20px_40px_-16px_rgba(23,105,255,0.85)]">
                  <Sparkles className="h-7 w-7" />
                </span>
                <h3 className="relative mt-5 font-display text-[1.5rem] font-bold tracking-[-0.03em] text-ink">
                  Lost in space? Nothing in this orbit.
                </h3>
                <p className="relative mx-auto mt-2 max-w-md text-[0.95rem] leading-relaxed text-slate">
                  No events match your current search and filters. Try another keyword, switch a
                  category, or reset the radar to see all {total} sample events.
                </p>
                <button
                  type="button"
                  onClick={onClear}
                  className="btn-light relative mt-6 !py-3 text-sm"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset filters
                </button>
              </div>
            </Reveal>
          )}

          {/* Footnote */}
          <Reveal className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center text-[0.78rem] text-slate/75">
            <span className="inline-flex items-center gap-1.5">
              <span className="grid h-4 w-4 place-items-center rounded-full bg-lime text-midnight">
                <Check className="h-2.5 w-2.5" strokeWidth="3" />
              </span>
              Free for MIT AOE students with ID
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="grid h-4 w-4 place-items-center rounded-full bg-elec/15 text-elec">
                <Check className="h-2.5 w-2.5" strokeWidth="3" />
              </span>
              Registrations, interests &amp; bookmarks saved on this device
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="grid h-4 w-4 place-items-center rounded-full bg-neon/15 text-neon">
                <Check className="h-2.5 w-2.5" strokeWidth="3" />
              </span>
              {total} sample events in this demo
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
