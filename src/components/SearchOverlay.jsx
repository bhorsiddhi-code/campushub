import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { EVENTS, filterEvents } from '../data/events.js'
import { CLUBS, DEPARTMENTS } from '../data/site.js'
import { ICON_MAP, ArrowRight, ArrowUpRight, Search, Sparkles, X } from './Icons.jsx'

const SUGGESTIONS = ['TECHNOVA', 'Workshops', 'Cultural', 'Design', 'Sports', 'Entertainment']

const CLUB_TONES = {
  Technology: 'from-elec to-grape',
  Creativity: 'from-neon to-grape',
  Cultural: 'from-grape to-neon',
  Sports: 'from-lime to-aqua',
  Innovation: 'from-aqua to-elec',
}

const norm = (s) => s.toLowerCase().trim()

function scrollToSection(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/*
 * SearchOverlay — command-palette style search across events, clubs and
 * departments. Opens from the navbar search icon or with "/" / Ctrl+K.
 */
export default function SearchOverlay({ open, onClose, events = EVENTS, onOpenEvent }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (!open) return
    setQuery('')
    const t = window.setTimeout(() => inputRef.current?.focus(), 60)
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(t)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  useEffect(() => {
    if (!open) return
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = prev
    }
  }, [open])

  const q = norm(query)

  const results = useMemo(() => {
    const eventHits = (q
      ? events.filter((e) =>
          [e.title, e.category, e.club, e.venue, e.blurb, ...(e.highlights ?? [])]
            .join(' ')
            .toLowerCase()
            .includes(q),
        )
      : events
    ).slice(0, 6)

    const clubHits = q
      ? CLUBS.filter((c) =>
          [c.name, c.full, c.category, c.tagline].join(' ').toLowerCase().includes(q),
        ).slice(0, 3)
      : []

    const deptHits = q
      ? DEPARTMENTS.filter((d) =>
          [d.name, d.short, d.tagline].join(' ').toLowerCase().includes(q),
        ).slice(0, 3)
      : []

    return { eventHits, clubHits, deptHits }
  }, [events, q])

  const total = results.eventHits.length + results.clubHits.length + results.deptHits.length
  if (!open) return null

  const pickEvent = (id) => {
    onClose()
    window.setTimeout(() => onOpenEvent?.(id), 40)
  }

  const pickSection = (id) => {
    onClose()
    window.setTimeout(() => scrollToSection(id), 40)
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[140] flex items-start justify-center overflow-y-auto bg-void/75 px-4 pb-10 pt-[9vh] backdrop-blur-md sm:pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Search CAMPUSVERSE"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-panel relative w-full max-w-2xl overflow-hidden rounded-[28px] bg-white shadow-[0_50px_120px_-30px_rgba(6,10,34,0.9)] ring-1 ring-white/60">
        {/* Gradient hairline */}
        <div className="h-1 w-full bg-[linear-gradient(90deg,#20c5e8,#1769ff_35%,#9b5cff_68%,#ff568b)]" />

        {/* Input row */}
        <div className="flex items-center gap-3 px-5 pt-5 sm:px-7">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-elec via-grape to-neon text-white shadow-[0_12px_26px_-10px_rgba(23,105,255,0.8)]">
            <Search className="h-5 w-5" />
          </span>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search events, clubs, departments…"
            aria-label="Search events, clubs and departments"
            className="h-12 w-full flex-1 bg-transparent font-display text-lg font-medium text-ink outline-none placeholder:text-slate/45 sm:text-xl"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-lav text-ink/70 transition hover:bg-ink hover:text-white"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Suggestion chips */}
        <div className="flex flex-wrap items-center gap-2 px-5 pb-4 pt-3 sm:px-7">
          <span className="mr-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-slate/55">
            Try
          </span>
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setQuery(s)}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                norm(query) === norm(s)
                  ? 'border-transparent bg-ink text-white'
                  : 'border-line bg-mist text-slate hover:border-elec/40 hover:text-elec'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="mx-5 h-px bg-line sm:mx-7" />

        {/* Results */}
        <div className="max-h-[56vh] overflow-y-auto px-3 py-3 sm:px-4">
          {q && total === 0 && (
            <div className="flex flex-col items-center px-4 py-10 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br from-lav to-lav-2 text-grape">
                <Sparkles className="h-7 w-7" />
              </span>
              <p className="mt-4 font-display text-lg font-bold text-ink">
                No matches in this universe
              </p>
              <p className="mt-1 max-w-sm text-sm text-slate">
                Nothing found for{' '}
                <span className="font-semibold text-ink">&ldquo;{query.trim()}&rdquo;</span>. Try a
                different keyword like &ldquo;technova&rdquo;, &ldquo;design&rdquo; or
                &ldquo;workshops&rdquo;.
              </p>
            </div>
          )}

          {results.eventHits.length > 0 && (
            <div>
              <p className="px-3 pb-1.5 pt-1 text-[0.66rem] font-bold uppercase tracking-[0.2em] text-slate/55">
                {q ? 'Events' : 'Happening on campus'}
              </p>
              {results.eventHits.map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => pickEvent(e.id)}
                  className="group flex w-full items-center gap-3.5 rounded-2xl px-3 py-2.5 text-left transition hover:bg-lav"
                >
                  <img
                    src={e.image}
                    alt=""
                    className="h-12 w-12 shrink-0 rounded-xl object-cover shadow-sm"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display text-[0.98rem] font-semibold text-ink">
                      {e.title}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-slate">
                      {e.category} · {e.dateShort} · {e.venue}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[0.68rem] font-bold text-elec opacity-0 shadow-sm transition group-hover:opacity-100">
                    View <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              ))}
            </div>
          )}

          {results.clubHits.length > 0 && (
            <div className="mt-1">
              <p className="px-3 pb-1.5 pt-2 text-[0.66rem] font-bold uppercase tracking-[0.2em] text-slate/55">
                Clubs
              </p>
              {results.clubHits.map((c) => {
                const Icon = ICON_MAP[c.icon] ?? Sparkles
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => pickSection('clubs')}
                    className="group flex w-full items-center gap-3.5 rounded-2xl px-3 py-2.5 text-left transition hover:bg-lav"
                  >
                    <span
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${CLUB_TONES[c.category] ?? 'from-elec to-grape'} text-white shadow-sm`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display text-[0.98rem] font-semibold text-ink">
                        {c.name}{' '}
                        <span className="font-sans text-xs font-normal text-slate">
                          · {c.full}
                        </span>
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-slate">{c.tagline}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate/35 transition group-hover:translate-x-0.5 group-hover:text-elec" />
                  </button>
                )
              })}
            </div>
          )}

          {results.deptHits.length > 0 && (
            <div className="mt-1">
              <p className="px-3 pb-1.5 pt-2 text-[0.66rem] font-bold uppercase tracking-[0.2em] text-slate/55">
                Departments
              </p>
              {results.deptHits.map((d) => {
                const Icon = ICON_MAP[d.icon] ?? Sparkles
                return (
                  <button
                    key={d.name}
                    type="button"
                    onClick={() => pickSection('departments')}
                    className="group flex w-full items-center gap-3.5 rounded-2xl px-3 py-2.5 text-left transition hover:bg-lav"
                  >
                    <span
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white shadow-sm"
                      style={{ background: `linear-gradient(140deg, ${d.color}, #101b4f)` }}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display text-[0.98rem] font-semibold text-ink">
                        {d.name}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-slate">{d.tagline}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate/35 transition group-hover:translate-x-0.5 group-hover:text-elec" />
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer hints */}
        <div className="flex items-center justify-between gap-3 border-t border-line bg-mist/70 px-5 py-3 text-[0.7rem] text-slate sm:px-7">
          <span className="hidden items-center gap-2 sm:flex">
            <kbd className="rounded-md border border-line bg-white px-1.5 py-0.5 font-sans text-[0.65rem] font-semibold text-ink">
              esc
            </kbd>
            to close
          </span>
          <span className="font-medium">
            {q ? `${total} result${total === 1 ? '' : 's'}` : 'Searching all of CAMPUSVERSE'}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            MIT AOE · Alandi, Pune
          </span>
        </div>
      </div>
    </div>,
    document.body,
  )
}
