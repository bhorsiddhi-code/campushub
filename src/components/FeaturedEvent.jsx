import { useCallback, useRef, useState } from 'react'
import ConfettiBurst from './ConfettiBurst.jsx'
import { categoryMeta } from '../lib/categories.js'
import {
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Heart,
  MapPin,
  Sparkles,
  Star,
  Ticket,
  Users,
} from './Icons.jsx'

const fmt = (n) => n.toLocaleString('en-US')

/*
 * FeaturedEvent — the premium spotlight inside Discover. TECHNOVA 2026 gets
 * an animated conic gradient border, a subtle pointer-driven 3D tilt, a large
 * event photograph, full event meta and a working Register Now flow.
 */
export default function FeaturedEvent({
  event,
  counts,
  isRegistered,
  isInterested,
  onExplore,
  onRegister,
  onToggleInterested,
}) {
  const frameRef = useRef(null)
  const rafRef = useRef(0)
  const [showConfetti, setShowConfetti] = useState(false)
  const [burstKey, setBurstKey] = useState(0)

  const meta = categoryMeta(event.category)
  const CategoryIcon = meta.icon
  const fact = event.fact ?? { value: '2', label: 'Days' }

  /* Subtle 3D tilt that follows the pointer on mouse-driven devices. */
  const handleMove = useCallback((e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return
    const el = frameRef.current
    if (!el) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const rect = el.getBoundingClientRect()
    const mx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2))
    const my = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2))
    cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty('--ry', `${(mx * 2.4).toFixed(2)}deg`)
      el.style.setProperty('--rx', `${(-my * 2).toFixed(2)}deg`)
      el.style.setProperty('--ty', '-4px')
    })
  }, [])

  const resetTilt = useCallback(() => {
    const el = frameRef.current
    if (!el) return
    cancelAnimationFrame(rafRef.current)
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--ty', '0px')
  }, [])

  const handleRegister = () => {
    if (isRegistered) return
    onRegister?.(event.id)
    setBurstKey((k) => k + 1)
    setShowConfetti(true)
    window.setTimeout(() => setShowConfetti(false), 1300)
  }

  return (
    <div
      ref={frameRef}
      onPointerMove={handleMove}
      onPointerLeave={resetTilt}
      className="feature-border group"
    >
      <div className="feature-card relative overflow-hidden text-white">
        {/* Ambient glows */}
        <div
          className="pointer-events-none absolute -left-24 top-0 h-[360px] w-[360px] rounded-full bg-elec/40 blur-[100px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-28 left-1/3 h-[340px] w-[340px] rounded-full bg-grape/35 blur-[100px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-20 top-10 h-[280px] w-[280px] rounded-full bg-neon/20 blur-[100px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-dot-grid-dark opacity-50"
          aria-hidden="true"
        />

        <div className="relative grid lg:grid-cols-[1.02fr_0.98fr]">
          {/* ---------- Copy ---------- */}
          <div className="relative z-10 order-2 flex flex-col p-6 sm:p-9 lg:order-1 lg:py-10 lg:pl-11 lg:pr-8 xl:py-11">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[linear-gradient(100deg,#ff568b,#9b5cff)] px-3.5 py-1.5 font-display text-[0.68rem] font-bold uppercase tracking-[0.16em] text-white shadow-[0_12px_28px_-12px_rgba(255,86,139,0.9)]">
                <Star className="h-3.5 w-3.5" filled />
                Featured event
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-display text-[0.68rem] font-bold uppercase tracking-[0.14em] shadow-lg ${meta.chip}`}
              >
                <CategoryIcon className="h-3.5 w-3.5" />
                {event.category}
              </span>
              {isRegistered && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-lime/15 px-3 py-1.5 text-[0.7rem] font-semibold text-lime ring-1 ring-lime/30">
                  <Check className="h-3.5 w-3.5" strokeWidth="2.6" />
                  You&rsquo;re going
                </span>
              )}
            </div>

            <p className="mt-6 font-display text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-aqua sm:text-[0.72rem] sm:tracking-[0.22em]">
              {event.featureKicker}
            </p>
            <h3 className="mt-3 font-display text-[clamp(2.3rem,4.6vw,4rem)] font-bold leading-[0.94] tracking-[-0.045em]">
              {event.titleMain ? (
                <>
                  {event.titleMain}
                  <span className="text-gradient-hero whitespace-nowrap"> {event.titleAccent}</span>
                </>
              ) : (
                event.title
              )}
            </h3>
            <p className="mt-4 font-display text-[1.02rem] font-semibold leading-snug text-white">
              {event.tagline}
            </p>
            <p className="mt-2 max-w-xl text-[0.95rem] leading-relaxed text-white/68">
              {event.blurb}
            </p>

            {/* Date · Time · Venue · Organising club */}
            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.055] px-3.5 py-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-elec to-grape text-white shadow-[0_10px_22px_-10px_rgba(23,105,255,0.9)]">
                  <Calendar className="h-[18px] w-[18px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.6rem] font-bold uppercase tracking-[0.16em] text-white/45">
                    Date
                  </span>
                  <span className="mt-0.5 block font-display text-[0.9rem] font-semibold leading-snug text-white">
                    {event.dateFull}
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.055] px-3.5 py-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-grape to-neon text-white shadow-[0_10px_22px_-10px_rgba(155,92,255,0.9)]">
                  <Clock className="h-[18px] w-[18px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.6rem] font-bold uppercase tracking-[0.16em] text-white/45">
                    Time
                  </span>
                  <span className="mt-0.5 block font-display text-[0.9rem] font-semibold leading-snug text-white">
                    {event.timeFull}
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.055] px-3.5 py-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-aqua to-elec text-white shadow-[0_10px_22px_-10px_rgba(32,197,232,0.9)]">
                  <MapPin className="h-[18px] w-[18px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.6rem] font-bold uppercase tracking-[0.16em] text-white/45">
                    Venue
                  </span>
                  <span className="mt-0.5 block font-display text-[0.9rem] font-semibold leading-snug text-white">
                    {event.venue}
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.055] px-3.5 py-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-lime text-midnight shadow-[0_10px_22px_-10px_rgba(150,200,40,0.9)]">
                  <Users className="h-[18px] w-[18px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.6rem] font-bold uppercase tracking-[0.16em] text-white/45">
                    Organising club
                  </span>
                  <span className="mt-0.5 block font-display text-[0.9rem] font-semibold leading-snug text-white">
                    {event.club}
                  </span>
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <div className="relative">
                <ConfettiBurst show={showConfetti} burstKey={burstKey} />
                <button
                  type="button"
                  onClick={handleRegister}
                  disabled={isRegistered}
                  className={`flex h-[52px] w-full items-center justify-center gap-2 rounded-full px-6 text-[0.95rem] font-semibold transition-all duration-300 sm:w-auto sm:min-w-[204px] ${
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
                      <ArrowUpRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
              <button
                type="button"
                onClick={() => onToggleInterested(event.id)}
                aria-pressed={isInterested}
                className={`group inline-flex h-[52px] items-center justify-center gap-2 rounded-full border px-5 text-[0.92rem] font-semibold backdrop-blur-md transition-all duration-300 ${
                  isInterested
                    ? 'border-neon/60 bg-neon/20 text-white'
                    : 'border-white/20 bg-white/[0.06] text-white hover:border-neon/50 hover:bg-white/[0.12]'
                }`}
              >
                <Heart
                  className={`h-4.5 w-4.5 transition-transform group-hover:scale-110 ${
                    isInterested ? 'text-neon' : ''
                  }`}
                  filled={isInterested}
                />
                {isInterested ? 'Interested' : 'Mark as interested'}
                <span className="rounded-full bg-white/12 px-2 py-0.5 text-xs font-bold text-white/85">
                  {fmt(counts.interested)}
                </span>
              </button>
            </div>

            {/* Friendly registration confirmation */}
            {isRegistered && (
              <div
                role="status"
                aria-live="polite"
                className="confirmation-pop mt-4 flex items-start gap-2.5 rounded-2xl border border-lime/30 bg-lime/[0.08] px-4 py-3 text-[0.82rem] leading-relaxed text-white/80"
              >
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime text-midnight">
                  <Check className="h-3 w-3" strokeWidth="3" />
                </span>
                <span>
                  <b className="font-semibold text-lime">You&rsquo;re in!</b> Your spot for{' '}
                  {event.title} is saved on this device — bring your student ID and arrive early.
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={() => onExplore(event.id)}
              className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full text-[0.82rem] font-semibold text-white/70 underline-offset-4 transition hover:text-white hover:underline"
            >
              View full event details
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            {/* Mini stats */}
            <div className="mt-6 grid max-w-md grid-cols-3 border-t border-white/10 pt-4">
              <div className="pr-3">
                <p className="font-display text-2xl font-bold leading-none">
                  {fmt(counts.registered)}
                </p>
                <p className="mt-2 whitespace-nowrap text-[0.64rem] font-semibold uppercase tracking-[0.12em] text-white/45 sm:text-[0.72rem] sm:font-normal sm:tracking-[0.14em]">
                  Registered
                </p>
              </div>
              <div className="border-l border-white/10 px-3 sm:px-5">
                <p className="font-display text-2xl font-bold leading-none">
                  {fmt(counts.interested)}
                </p>
                <p className="mt-2 whitespace-nowrap text-[0.64rem] font-semibold uppercase tracking-[0.12em] text-white/45 sm:text-[0.72rem] sm:font-normal sm:tracking-[0.14em]">
                  Interested
                </p>
              </div>
              <div className="border-l border-white/10 pl-3 sm:pl-5">
                <p className="font-display text-2xl font-bold leading-none">{fact.value}</p>
                <p className="mt-2 whitespace-nowrap text-[0.64rem] font-semibold uppercase tracking-[0.12em] text-white/45 sm:text-[0.72rem] sm:font-normal sm:tracking-[0.14em]">
                  {fact.label}
                </p>
              </div>
            </div>
          </div>

          {/* ---------- Large event photograph ---------- */}
          <div className="relative order-1 min-h-[270px] p-3 pb-0 sm:min-h-[370px] sm:p-5 sm:pb-0 lg:order-2 lg:flex lg:min-h-0 lg:p-5 lg:pl-0">
            <div className="relative h-full min-h-[250px] w-full overflow-hidden rounded-[24px] border border-white/12 sm:min-h-[340px] sm:rounded-[30px] lg:min-h-[548px]">
              <img
                src={event.image}
                alt={event.imageAlt ?? `${event.title} event photograph`}
                className="absolute inset-0 h-full w-full object-cover brightness-[1.16] contrast-[1.03] saturate-[1.1] transition-transform duration-[1300ms] ease-out group-hover:scale-[1.06]"
                style={{ objectPosition: event.imagePosition ?? 'center' }}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,10,34,0.3)_0%,transparent_36%,rgba(6,10,34,0.84)_100%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_85%_0%,rgba(155,92,255,0.3),transparent_65%)]" />

              {/* Floating highlight chips */}
              <div className="absolute left-4 top-4 flex flex-wrap gap-2 sm:left-5 sm:top-5">
                {(event.highlights ?? []).slice(0, 2).map((h, i) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-[0.72rem] font-semibold text-white backdrop-blur-md"
                  >
                    {i === 0 && <Sparkles className="h-3.5 w-3.5 text-lime" />}
                    {h}
                  </span>
                ))}
              </div>

              {/* Photo caption card */}
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/20 bg-void/55 p-3.5 backdrop-blur-xl sm:inset-x-5 sm:bottom-5">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-lime font-display text-[0.7rem] font-bold uppercase leading-tight tracking-wider text-midnight">
                    {event.dateMonth ?? 'Feb'}
                    <br />
                    {event.dateDay ?? '20'}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-[0.9rem] font-semibold leading-tight text-white sm:text-[0.95rem]">
                      {event.featureHeroLine ?? event.tagline}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-white/60">
                      {event.featureHeroMeta ?? `${event.timeFull} · ${event.venue}`}
                    </p>
                  </div>
                </div>
                <span className="hidden shrink-0 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-ink sm:inline-flex">
                  {event.featureEntry ?? 'Free entry'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
