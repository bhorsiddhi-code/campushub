import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import ActivityStrip from './components/ActivityStrip.jsx'
import DiscoverSection from './components/DiscoverSection.jsx'
import ClubsSection from './components/ClubsSection.jsx'
import DepartmentsSection from './components/DepartmentsSection.jsx'
import CampusLife from './components/CampusLife.jsx'
import Footer from './components/Footer.jsx'
import EventModal from './components/EventModal.jsx'
import { EVENTS, FEATURED_EVENT, filterEvents } from './data/events.js'
import { CATEGORIES } from './lib/categories.js'
import { useEventStore } from './hooks/useEventStore.js'

/*
 * App — owns the UI state:
 *   1. search query + active category (derived with useMemo)
 *   2. which event's modal is open
 *   3. persisted registered / interested / bookmarked flags (via useEventStore)
 * Displayed counters are always derived from base counts + flags.
 */
export default function App() {
  const { flags, toggleInterested, toggleBookmark, register } = useEventStore()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [activeId, setActiveId] = useState(null)
  const searchRef = useRef(null)

  const trimmedQuery = query.trim()
  const queryMatches = useMemo(() => filterEvents(EVENTS, query, 'All'), [query])
  const filtered = useMemo(() => filterEvents(EVENTS, query, category), [query, category])

  /* Tab counts follow the current search text, ignoring the category tab. */
  const counts = useMemo(() => {
    const next = { All: queryMatches.length }
    for (const cat of CATEGORIES) {
      if (cat !== 'All') next[cat] = queryMatches.filter((event) => event.category === cat).length
    }
    return next
  }, [queryMatches])

  const isFiltered = category !== 'All' || trimmedQuery !== ''

  const openEvent = useCallback((id) => setActiveId(id), [])
  const closeModal = useCallback(() => setActiveId(null), [])

  const clearFilters = useCallback(() => {
    setQuery('')
    setCategory('All')
    requestAnimationFrame(() => searchRef.current?.focus())
  }, [])

  /* "See their events" on a club card pre-filters the directory. */
  const exploreClub = useCallback((club) => {
    setQuery(club.search ?? club.name)
    setCategory('All')
    requestAnimationFrame(() => {
      document.getElementById('events')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }, [])

  /* Lock page scroll while the dialog is mounted. */
  useEffect(() => {
    if (!activeId) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previous
    }
  }, [activeId])

  const activeEvent = activeId ? (EVENTS.find((event) => event.id === activeId) ?? null) : null
  const activeFlags = activeEvent ? (flags[activeEvent.id] ?? {}) : {}
  const activeCounts = activeEvent
    ? {
        registered: activeEvent.registered + (activeFlags.registered ? 1 : 0),
        interested: activeEvent.interested + (activeFlags.interested ? 1 : 0),
      }
    : null

  const featuredFlags = flags[FEATURED_EVENT.id] ?? {}
  const featuredCounts = {
    registered: FEATURED_EVENT.registered + (featuredFlags.registered ? 1 : 0),
    interested: FEATURED_EVENT.interested + (featuredFlags.interested ? 1 : 0),
  }

  return (
    <div id="top" className="relative min-h-screen overflow-x-clip">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[160] focus:rounded-full focus:bg-lime focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-midnight"
      >
        Skip to content
      </a>

      <Header onOpenEvent={openEvent} />

      <main id="main">
        <Hero onOpenEvent={openEvent} />
        <ActivityStrip />
        <DiscoverSection
          filtered={filtered}
          total={EVENTS.length}
          query={query}
          onQueryChange={setQuery}
          category={category}
          onCategoryChange={setCategory}
          counts={counts}
          onClear={clearFilters}
          isFiltered={isFiltered}
          searchRef={searchRef}
          flags={flags}
          onOpenEvent={openEvent}
          onToggleInterested={toggleInterested}
          onToggleBookmark={toggleBookmark}
          onRegister={register}
          featured={FEATURED_EVENT}
          featuredCounts={featuredCounts}
          featuredRegistered={Boolean(featuredFlags.registered)}
          featuredInterested={Boolean(featuredFlags.interested)}
        />
        <ClubsSection onExploreClub={exploreClub} />
        <DepartmentsSection />
        <CampusLife />
      </main>

      <Footer />

      {activeEvent && activeCounts && (
        <EventModal
          key={activeEvent.id}
          event={activeEvent}
          counts={activeCounts}
          isRegistered={Boolean(activeFlags.registered)}
          isInterested={Boolean(activeFlags.interested)}
          isBookmarked={Boolean(activeFlags.bookmarked)}
          onRegister={register}
          onToggleInterested={toggleInterested}
          onToggleBookmark={toggleBookmark}
          onClose={closeModal}
        />
      )}
    </div>
  )
}
