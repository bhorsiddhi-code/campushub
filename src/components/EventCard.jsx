import { Bookmark, Calendar, Check, Clock, Heart, MapPin, Users } from './Icons.jsx'
import { categoryMeta } from '../lib/categories.js'

const fmt = (n) => n.toLocaleString('en-US')
const compact = (n) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : `${n}`)

/*
 * EventCard — card for the event directory. The title button stretches an
 * invisible hit area across the card; the bookmark, interested and details
 * buttons sit above it (z-2) so every action stays independent and keyboard
 * accessible.
 */
export default function EventCard({
  event,
  isInterested,
  isRegistered,
  isBookmarked,
  onOpen,
  onToggleInterested,
  onToggleBookmark,
}) {
  const going = event.registered + (isRegistered ? 1 : 0)
  const interested = event.interested + (isInterested ? 1 : 0)
  const badge = categoryMeta(event.category).chip

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-white bg-white shadow-[0_26px_60px_-38px_rgba(11,16,53,0.4)] ring-1 ring-ink/[0.04] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_38px_74px_-30px_rgba(23,105,255,0.42)]">
      {/* Poster */}
      <div className="relative aspect-[16/10] overflow-hidden bg-lav">
        <img
          src={event.image}
          alt={`${event.title} event photograph`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.07]"
          style={{ objectPosition: event.imagePosition ?? 'center' }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,10,34,0.35)_0%,transparent_38%,rgba(6,10,34,0.62)_100%)]" />

        <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2 pr-14">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.66rem] font-bold uppercase tracking-[0.12em] shadow-lg ${badge}`}
          >
            {event.category}
          </span>
          {isRegistered && (
            <span className="inline-flex items-center gap-1 rounded-full bg-lime px-2.5 py-1.5 text-[0.64rem] font-bold uppercase tracking-[0.1em] text-midnight shadow-lg">
              <Check className="h-3 w-3" strokeWidth="3" />
              Registered
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onToggleBookmark(event.id)}
          aria-pressed={isBookmarked}
          aria-label={isBookmarked ? `Remove bookmark from ${event.title}` : `Bookmark ${event.title}`}
          title={isBookmarked ? 'Remove bookmark' : 'Save event'}
          className={`absolute right-4 top-4 z-[2] grid h-10 w-10 place-items-center rounded-full border shadow-[0_10px_24px_-10px_rgba(6,10,34,0.65)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 ${
            isBookmarked
              ? 'bookmark-on border-lime bg-lime text-midnight shadow-[0_12px_26px_-8px_rgba(215,255,101,0.85)]'
              : 'border-white/70 bg-white/90 text-ink/75 hover:bg-white hover:text-elec'
          }`}
        >
          <Bookmark className="h-[18px] w-[18px]" filled={isBookmarked} />
        </button>

        <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-ink shadow-md backdrop-blur">
          <Calendar className="h-3.5 w-3.5 text-elec" />
          {event.dateShort}
        </span>

        <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-void/55 px-3 py-1.5 text-[0.72rem] font-medium text-white backdrop-blur-md">
          <Users className="h-3.5 w-3.5 text-aqua" />
          {compact(going)} going
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-elec">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-aqua to-grape" />
          {event.club}
        </p>

        <h3 className="mt-2 font-display text-[1.32rem] font-bold leading-[1.12] tracking-[-0.025em] text-ink">
          <button
            type="button"
            onClick={() => onOpen(event.id)}
            className="text-left after:absolute after:inset-0 after:z-[1] after:rounded-[26px] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-elec"
          >
            {event.title}
          </button>
        </h3>

        <p className="mt-2 line-clamp-2 text-[0.9rem] leading-relaxed text-slate">{event.blurb}</p>

        <div className="mt-4 flex-1 space-y-2 text-[0.82rem] text-slate">
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-grape" />
            <span className="truncate">{event.venue}</span>
          </p>
          <p className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0 text-neon" />
            <span className="truncate">{event.timeShort}</span>
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-3 border-t border-line pt-4">
          <span className="flex items-center gap-1.5 text-xs font-medium text-slate">
            <Heart className="h-3.5 w-3.5 text-neon" filled={isInterested} />
            {fmt(interested)} interested
          </span>

          <div className="relative z-[2] ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleInterested(event.id)}
              aria-pressed={isInterested}
              aria-label={
                isInterested
                  ? `Remove interest in ${event.title}`
                  : `Mark ${event.title} as interested`
              }
              title={isInterested ? 'Remove interest' : 'Mark as interested'}
              className={`grid h-9 w-9 place-items-center rounded-full border transition-all duration-300 ${
                isInterested
                  ? 'border-neon/40 bg-[#fff0f5] text-neon'
                  : 'border-line bg-white text-slate hover:border-neon/40 hover:text-neon'
              }`}
            >
              <Heart className={`h-4 w-4 ${isInterested ? 'scale-110' : ''}`} filled={isInterested} />
            </button>
            <button
              type="button"
              onClick={() => onOpen(event.id)}
              className="inline-flex h-9 items-center whitespace-nowrap rounded-full bg-ink px-4 text-xs font-semibold text-white transition-all duration-300 hover:bg-elec hover:shadow-[0_10px_20px_-10px_rgba(23,105,255,0.9)]"
            >
              View Details
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
