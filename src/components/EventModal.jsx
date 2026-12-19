import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import ConfettiBurst from './ConfettiBurst.jsx'
import { categoryMeta } from '../lib/categories.js'
import {
  Bookmark,
  Calendar,
  Check,
  Clock,
  Heart,
  MapPin,
  Sparkles,
  Ticket,
  Users,
  X,
} from './Icons.jsx'

const fmt = (n) => n.toLocaleString('en-US')

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'

/*
 * EventModal — accessible event detail dialog rendered in a portal.
 * Escape / backdrop / X close, Tab focus is trapped, focus is restored on
 * close. Register Now is idempotent and shows a friendly confirmation;
 * Interested and Bookmark are instant toggles.
 */
export default function EventModal({
  event,
  counts,
  isRegistered,
  isInterested,
  isBookmarked,
  onRegister,
  onToggleInterested,
  onToggleBookmark,
  onClose,
}) {
  const [showConfetti, setShowConfetti] = useState(false)
  const [burstKey, setBurstKey] = useState(0)
  const registeredRef = useRef(isRegistered)
  registeredRef.current = isRegistered
  const panelRef = useRef(null)
  const closeBtnRef = useRef(null)
  const previousFocusRef = useRef(null)

  const requestClose = useCallback(() => onClose(), [onClose])

  /* Remember trigger, focus the dialog, restore focus on unmount */
  useEffect(() => {
    previousFocusRef.current = document.activeElement
    const t = window.setTimeout(() => closeBtnRef.current?.focus(), 50)
    return () => {
      window.clearTimeout(t)
      const prev = previousFocusRef.current
      if (prev && typeof prev.focus === 'function' && document.contains(prev)) {
        prev.focus({ preventScroll: true })
      }
    }
  }, [])

  /* Escape closes; Tab is trapped inside the panel */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        requestClose()
        return
      }
      if (e.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return
      const items = Array.from(panel.querySelectorAll(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement,
      )
      if (items.length === 0) {
        e.preventDefault()
        return
      }
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      if (e.shiftKey) {
        if (active === first || !panel.contains(active)) {
          e.preventDefault()
          last.focus()
        }
      } else if (active === last || !panel.contains(active)) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [requestClose])

  const handleRegister = () => {
    if (registeredRef.current) return
    onRegister(event.id)
    setBurstKey((k) => k + 1)
    setShowConfetti(true)
    window.setTimeout(() => setShowConfetti(false), 1300)
    /* Bring the friendly confirmation into view inside the scrollable dialog. */
    window.setTimeout(() => {
      const panel = panelRef.current
      if (!panel) return
      const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      panel.scrollTo({ top: panel.scrollHeight, behavior: reduce ? 'auto' : 'smooth' })
    }, 140)
  }

  const meta = categoryMeta(event.category)
  const CategoryIcon = meta.icon

  return createPortal(
    <div
      className="modal-overlay fixed inset-0 z-[130] flex items-end justify-center overflow-y-auto bg-void/78 p-0 backdrop-blur-md sm:items-center sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) requestClose()
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="event-modal-title"
        className="modal-panel relative my-0 max-h-[94vh] w-full max-w-[940px] overflow-y-auto rounded-t-[30px] bg-white text-ink shadow-[0_60px_140px_-30px_rgba(3,6,28,0.95)] ring-1 ring-white/60 sm:my-6 sm:rounded-[34px]"
      >
        {/* ---------- Poster header ---------- */}
        <div className="relative h-[248px] overflow-hidden sm:h-[310px]">
          <img
            src={event.image}
            alt={`${event.title} event photograph`}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: event.imagePosition ?? 'center' }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,10,34,0.5)_0%,rgba(6,10,34,0.1)_35%,rgba(6,10,34,0.88)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(80%_80%_at_10%_100%,rgba(23,105,255,0.45),transparent_60%)] mix-blend-screen" />

          <span
            className={`absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-display text-[0.68rem] font-bold uppercase tracking-[0.12em] shadow-lg sm:left-7 sm:top-6 ${meta.chip}`}
          >
            <CategoryIcon className="h-3.5 w-3.5" />
            {event.category}
          </span>

          <div className="absolute right-4 top-4 z-10 flex items-center gap-2 sm:right-6 sm:top-6">
            <button
              type="button"
              onClick={() => onToggleBookmark(event.id)}
              aria-pressed={isBookmarked}
              aria-label={
                isBookmarked
                  ? `Remove bookmark from ${event.title}`
                  : `Bookmark ${event.title}`
              }
              title={isBookmarked ? 'Remove bookmark' : 'Save event'}
              className={`grid h-11 w-11 place-items-center rounded-full border transition-all duration-300 ${
                isBookmarked
                  ? 'bookmark-on border-lime bg-lime text-midnight shadow-[0_12px_26px_-8px_rgba(215,255,101,0.85)]'
                  : 'border-white/25 bg-white/15 text-white backdrop-blur-md hover:bg-white hover:text-ink'
              }`}
            >
              <Bookmark className="h-5 w-5" filled={isBookmarked} />
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={requestClose}
              aria-label="Close event details"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition hover:rotate-90 hover:bg-white hover:text-ink"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-lime">
              {event.dateShort} · {event.venue.split(',')[0]}
            </p>
            <h2
              id="event-modal-title"
              className="mt-2 max-w-[36rem] font-display text-[clamp(1.7rem,4.2vw,2.7rem)] font-bold leading-[1.02] tracking-[-0.035em] text-white"
            >
              {event.title}
            </h2>
            <p className="mt-2 text-sm text-white/75 sm:text-[0.95rem]">{event.tagline ?? event.blurb}</p>
          </div>
        </div>

        {/* ---------- Body ---------- */}
        <div className="grid gap-7 p-5 sm:p-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-9">
          {/* Left */}
          <div>
            <h3 className="font-display text-[1.05rem] font-bold tracking-tight text-ink">
              About this event
            </h3>
            <p className="mt-2.5 text-[0.95rem] leading-[1.75] text-slate">{event.description}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {(event.highlights ?? []).map((h) => (
                <span
                  key={h}
                  className="inline-flex items-center gap-1.5 rounded-full bg-lav px-3 py-1.5 text-xs font-semibold text-ink"
                >
                  <Check className="h-3.5 w-3.5 text-elec" />
                  {h}
                </span>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-line bg-mist p-3.5">
                <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-slate/60">
                  Registrations
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-ink">
                  {fmt(counts.registered)}
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-mist p-3.5">
                <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-slate/60">
                  Interested
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-ink">
                  {fmt(counts.interested)}
                </p>
              </div>
            </div>
          </div>

          {/* Right: details card */}
          <div className="flex flex-col rounded-[26px] border border-line bg-[linear-gradient(165deg,#f7f8fd,#f0eeff)] p-5 sm:p-6">
            <ul className="space-y-4">
              <li className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-elec to-grape text-white shadow-[0_10px_22px_-10px_rgba(23,105,255,0.9)]">
                  <Calendar className="h-[18px] w-[18px]" />
                </span>
                <span>
                  <span className="block text-[0.66rem] font-bold uppercase tracking-[0.16em] text-slate/55">
                    Date
                  </span>
                  <span className="mt-0.5 block font-display text-[0.98rem] font-semibold text-ink">
                    {event.dateFull}
                  </span>
                  <span className="text-xs text-slate">{event.dayLabel}</span>
                </span>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-grape to-neon text-white shadow-[0_10px_22px_-10px_rgba(155,92,255,0.9)]">
                  <Clock className="h-[18px] w-[18px]" />
                </span>
                <span>
                  <span className="block text-[0.66rem] font-bold uppercase tracking-[0.16em] text-slate/55">
                    Time
                  </span>
                  <span className="mt-0.5 block font-display text-[0.98rem] font-semibold text-ink">
                    {event.timeFull}
                  </span>
                  <span className="text-xs text-slate">{event.timeSub}</span>
                </span>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-aqua to-elec text-white shadow-[0_10px_22px_-10px_rgba(32,197,232,0.9)]">
                  <MapPin className="h-[18px] w-[18px]" />
                </span>
                <span>
                  <span className="block text-[0.66rem] font-bold uppercase tracking-[0.16em] text-slate/55">
                    Venue
                  </span>
                  <span className="mt-0.5 block font-display text-[0.98rem] font-semibold text-ink">
                    {event.venue}
                  </span>
                  <span className="text-xs text-slate">MIT AOE, Alandi, Pune</span>
                </span>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-lime text-midnight shadow-[0_10px_22px_-10px_rgba(150,200,40,0.9)]">
                  <Users className="h-[18px] w-[18px]" />
                </span>
                <span>
                  <span className="block text-[0.66rem] font-bold uppercase tracking-[0.16em] text-slate/55">
                    Organising club
                  </span>
                  <span className="mt-0.5 block font-display text-[0.98rem] font-semibold text-ink">
                    {event.club}
                  </span>
                  <span className="text-xs text-slate">Student-led at MIT AOE</span>
                </span>
              </li>
            </ul>

            <div className="mt-6 space-y-2.5 border-t border-line pt-5">
              {/* Register Now */}
              <div className="relative">
                <ConfettiBurst show={showConfetti} burstKey={burstKey} />
                <button
                  type="button"
                  onClick={handleRegister}
                  disabled={isRegistered}
                  aria-live="polite"
                  className={`flex h-[52px] w-full items-center justify-center gap-2 rounded-full text-[0.95rem] font-semibold transition-all duration-300 ${
                    isRegistered
                      ? 'cursor-default bg-[linear-gradient(100deg,#d7ff65,#b7f45b)] text-midnight shadow-[0_16px_34px_-16px_rgba(160,215,60,0.9)]'
                      : 'btn-primary !py-0'
                  }`}
                >
                  {isRegistered ? (
                    <>
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-midnight text-lime">
                        <Check className="h-3.5 w-3.5" strokeWidth="2.6" />
                      </span>
                      Registered — you&rsquo;re in!
                    </>
                  ) : (
                    <>
                      <Ticket className="h-[18px] w-[18px]" />
                      Register Now
                    </>
                  )}
                </button>
              </div>

              {/* Friendly registration confirmation */}
              {isRegistered && (
                <div
                  role="status"
                  aria-live="polite"
                  className="confirmation-pop flex items-start gap-2.5 rounded-2xl border border-[#b7e94a] bg-[#f4ffd9] px-4 py-3 text-left text-xs leading-relaxed text-[#33420f]"
                >
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-midnight text-lime">
                    <Check className="h-3 w-3" strokeWidth="3" />
                  </span>
                  <span>
                    <b className="font-semibold text-ink">You&rsquo;re in!</b> Your spot for{' '}
                    {event.title} is saved on this device. Bring your student ID and arrive 10
                    minutes early — see you there!
                  </span>
                </div>
              )}

              {/* Interested toggle with live counter */}
              <button
                type="button"
                onClick={() => onToggleInterested(event.id)}
                aria-pressed={isInterested}
                className={`flex h-[48px] w-full items-center justify-center gap-2 rounded-full border text-sm font-semibold transition-all duration-300 ${
                  isInterested
                    ? 'border-neon/40 bg-[#fff0f5] text-neon'
                    : 'border-line bg-white text-ink hover:border-neon/40 hover:text-neon'
                }`}
              >
                <Heart
                  className={`h-[18px] w-[18px] transition-transform ${isInterested ? 'scale-110' : ''}`}
                  filled={isInterested}
                />
                <span>{isInterested ? 'Interested' : 'Mark as interested'}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    isInterested
                      ? 'bg-white text-neon ring-1 ring-neon/20'
                      : 'bg-lav text-ink'
                  }`}
                >
                  {fmt(counts.interested)}
                </span>
              </button>

              <p className="pt-1 text-center text-[0.7rem] leading-relaxed text-slate/65">
                {isRegistered
                  ? 'Demo experience — your registration, interest and bookmarks are saved on this device.'
                  : 'Demo experience — registrations, interests and bookmarks are saved on this device only.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
