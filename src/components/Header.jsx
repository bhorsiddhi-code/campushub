import { useCallback, useEffect, useRef, useState } from 'react'
import Logo from './Logo.jsx'
import SearchOverlay from './SearchOverlay.jsx'
import { NAV_LINKS, NOTIFICATIONS } from '../data/site.js'
import { EVENTS } from '../data/events.js'
import {
  ArrowRight,
  Bell,
  Check,
  ICON_MAP,
  Menu,
  Search,
  Sparkles,
  X,
} from './Icons.jsx'

const SECTION_IDS = ['home', 'discover', 'events', 'clubs', 'departments', 'campus-life']
const READ_KEY = 'campusverse:notifications-read'

const TONES = {
  blue: 'from-elec to-grape text-white',
  pink: 'from-neon to-grape text-white',
  lime: 'from-lime to-[#a9f26e] text-midnight',
  aqua: 'from-aqua to-elec text-white',
}

function loadRead() {
  try {
    const raw = window.localStorage.getItem(READ_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

/*
 * Header — sticky glassmorphic navbar with the actual MIT AOE logo,
 * CAMPUSVERSE branding, section links, global search and notifications.
 */
export default function Header({ onOpenEvent }) {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [read, setRead] = useState(loadRead)
  const notifRef = useRef(null)
  const bellRef = useRef(null)
  const menuBtnRef = useRef(null)
  const menuPanelRef = useRef(null)

  const unread = NOTIFICATIONS.filter((n) => !read.includes(n.id)).length

  /* Scroll state + scroll-spy for the active nav link */
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      setScrolled(window.scrollY > 24)
      let current = 'home'
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 180) current = id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [])

  /* Global "/" and Ctrl/Cmd+K shortcuts open search */
  useEffect(() => {
    const onKey = (e) => {
      const target = e.target
      const typing =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setSearchOpen(true)
        setNotifOpen(false)
      } else if (e.key === '/' && !typing && !searchOpen) {
        e.preventDefault()
        setSearchOpen(true)
        setNotifOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [searchOpen])

  /* Close popovers on outside click / Escape */
  useEffect(() => {
    if (!notifOpen && !mobileOpen) return
    const onDown = (e) => {
      if (notifOpen && notifRef.current && !notifRef.current.contains(e.target)) {
        if (!bellRef.current?.contains(e.target)) setNotifOpen(false)
      }
      if (
        mobileOpen &&
        !menuBtnRef.current?.contains(e.target) &&
        !menuPanelRef.current?.contains(e.target)
      ) {
        setMobileOpen(false)
      }
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setNotifOpen(false)
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [notifOpen, mobileOpen])

  /* Persist read notifications */
  useEffect(() => {
    try {
      window.localStorage.setItem(READ_KEY, JSON.stringify(read))
    } catch {
      /* storage unavailable — state still works in memory */
    }
  }, [read])

  const closeSearch = useCallback(() => setSearchOpen(false), [])

  const markAllRead = () => setRead(NOTIFICATIONS.map((n) => n.id))

  const handleNotification = (n) => {
    setRead((prev) => (prev.includes(n.id) ? prev : [...prev, n.id]))
    setNotifOpen(false)
    if (n.eventId) {
      onOpenEvent?.(n.eventId)
    } else {
      document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleNav = (id) => {
    setMobileOpen(false)
    setActive(id === 'home' ? 'home' : id)
  }

  return (
    <>
      <header
        className={`sticky top-0 z-[80] -mb-[70px] border-b transition-[background-color,box-shadow,border-color] duration-500 xl:-mb-[80px] ${
          scrolled
            ? 'border-white/10 bg-[#070c28]/92 shadow-[0_24px_60px_-28px_rgba(3,6,28,0.95)] backdrop-blur-2xl'
            : 'border-white/[0.07] bg-[#070c28]/55 backdrop-blur-xl'
        }`}
      >
        <div className="container-x relative flex h-[70px] items-center justify-between gap-4 xl:h-[80px]">
          <Logo onDark imgClassName="h-6.5 sm:h-7 xl:h-8" />

          {/* Desktop links */}
          <nav aria-label="Primary" className="hidden items-center gap-0.5 xl:flex">
            {NAV_LINKS.map((link) => {
              const id = link.href.slice(1)
              const isActive = active === id
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNav(id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative rounded-full px-3.5 py-2 text-[0.86rem] font-medium tracking-[0.01em] transition-colors duration-300 ${
                    isActive ? 'text-white' : 'text-white/62 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-4 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-aqua via-elec to-neon transition-all duration-300 ${
                      isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                    }`}
                  />
                </a>
              )
            })}
          </nav>

          {/* Action icons */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => {
                setSearchOpen(true)
                setNotifOpen(false)
                setMobileOpen(false)
              }}
              aria-label="Search CAMPUSVERSE"
              className="group hidden h-10 items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.06] pl-3.5 pr-2 text-sm text-white/65 backdrop-blur-md transition hover:border-white/25 hover:bg-white/[0.12] hover:text-white sm:inline-flex"
            >
              <Search className="h-4 w-4" />
              <span className="hidden lg:inline">Search</span>
              <kbd className="hidden rounded-md border border-white/15 bg-white/10 px-1.5 py-0.5 font-sans text-[0.65rem] font-semibold text-white/55 lg:inline">
                /
              </kbd>
            </button>
            <button
              type="button"
              onClick={() => {
                setSearchOpen(true)
                setNotifOpen(false)
                setMobileOpen(false)
              }}
              aria-label="Search CAMPUSVERSE"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/12 bg-white/[0.06] text-white/85 backdrop-blur-md transition hover:border-white/30 hover:bg-white/[0.14] hover:text-white sm:hidden"
            >
              <Search className="h-[17px] w-[17px]" />
            </button>

            {/* No `relative` here on purpose: the notifications panel is absolutely
                positioned against the header's `.container-x` (nearest positioned
                ancestor) so it can span the viewport width on small screens. */}
            <div>
              <button
                ref={bellRef}
                type="button"
                onClick={() => setNotifOpen((v) => !v)}
                aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`}
                aria-expanded={notifOpen}
                className="relative grid h-9 w-9 place-items-center rounded-full border border-white/12 bg-white/[0.06] text-white/85 backdrop-blur-md transition hover:border-white/30 hover:bg-white/[0.14] hover:text-white sm:h-10 sm:w-10"
              >
                <Bell className="h-[18px] w-[18px]" />
                {unread > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-gradient-to-br from-neon to-grape px-1 text-[0.62rem] font-bold text-white shadow-[0_4px_12px_-2px_rgba(255,86,139,0.9)] ring-2 ring-[#070c28]">
                    {unread}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div
                  ref={notifRef}
                  role="dialog"
                  aria-label="Campus notifications"
                  className="notif-panel modal-panel z-[90] overflow-hidden rounded-[26px] border border-white/70 bg-white text-ink shadow-[0_40px_90px_-24px_rgba(6,10,34,0.7)]"
                >
                  <div className="flex items-start justify-between gap-3 px-5 pb-3 pt-5">
                    <div>
                      <p className="font-display text-[1.05rem] font-bold tracking-tight">
                        Campus radar
                      </p>
                      <p className="mt-0.5 text-xs text-slate">
                        {unread > 0 ? `${unread} new update${unread === 1 ? '' : 's'}` : "You're all caught up"}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={markAllRead}
                      disabled={unread === 0}
                      className="inline-flex items-center gap-1.5 rounded-full bg-lav px-3 py-1.5 text-[0.7rem] font-semibold text-ink transition hover:bg-lav-2 disabled:cursor-default disabled:opacity-45"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Mark all read
                    </button>
                  </div>
                  <div className="max-h-[60vh] overflow-y-auto px-2.5 pb-2.5">
                    {NOTIFICATIONS.map((n) => {
                      const Icon = ICON_MAP[n.icon] ?? Sparkles
                      const isRead = read.includes(n.id)
                      return (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => handleNotification(n)}
                          className={`group flex w-full items-start gap-3 rounded-2xl px-3 py-3 text-left transition hover:bg-lav ${
                            isRead ? 'opacity-65' : ''
                          }`}
                        >
                          <span
                            className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${TONES[n.tone] ?? TONES.blue} shadow-sm`}
                          >
                            <Icon className="h-[18px] w-[18px]" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-start justify-between gap-2">
                              <span className="font-display text-[0.9rem] font-semibold leading-snug">
                                {n.title}
                              </span>
                              {!isRead && (
                                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-neon shadow-[0_0_8px_rgba(255,86,139,0.9)]" />
                              )}
                            </span>
                            <span className="mt-1 block text-xs leading-relaxed text-slate">
                              {n.text}
                            </span>
                            <span className="mt-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-slate/55">
                              {n.time}
                            </span>
                          </span>
                        </button>
                      )
                    })}
                  </div>
                  <div className="flex items-center justify-between border-t border-line bg-mist/70 px-5 py-3 text-xs text-slate">
                    <span className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-elec" />
                      Live campus feed
                    </span>
                    <a
                      href="#events"
                      onClick={() => setNotifOpen(false)}
                      className="inline-flex items-center gap-1 font-semibold text-elec hover:underline"
                    >
                      All events <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </div>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/12 bg-white/[0.06] text-white backdrop-blur-md transition hover:bg-white/[0.14] sm:h-10 sm:w-10 xl:hidden"
            >
              {mobileOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
            </button>
          </div>
        </div>

        {/* Mobile / tablet menu */}
        {mobileOpen && (
          <div ref={menuPanelRef} id="mobile-menu" className="absolute inset-x-0 top-full xl:hidden">
            {/* Solid fill (no alpha / backdrop-filter): overlays nested inside the
                glass header render cleaner opaque than translucent. */}
            <div className="hero-rise mx-4 mt-2 rounded-[26px] border border-white/12 bg-[linear-gradient(180deg,#0d143f_0%,#080d2c_100%)] p-4 shadow-[0_40px_90px_-20px_rgba(3,6,28,0.95)] sm:mx-8" style={{ '--delay': '0ms' }}>
              <nav aria-label="Mobile" className="grid gap-1">
                {NAV_LINKS.map((link, i) => {
                  const id = link.href.slice(1)
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => handleNav(id)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 font-display text-[1.05rem] font-semibold transition ${
                        active === id
                          ? 'bg-gradient-to-r from-elec/25 via-grape/20 to-neon/15 text-white'
                          : 'text-white/75 hover:bg-white/[0.07] hover:text-white'
                      }`}
                    >
                      {link.label}
                      <span className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/30">
                        0{i + 1}
                      </span>
                    </a>
                  )
                })}
              </nav>
              <a
                href="#discover"
                onClick={() => setMobileOpen(false)}
                className="btn-primary mt-4 w-full"
              >
                Explore What&rsquo;s Happening
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </header>

      <SearchOverlay
        open={searchOpen}
        onClose={closeSearch}
        events={EVENTS}
        onOpenEvent={onOpenEvent}
      />
    </>
  )
}
