# CAMPUSVERSE — The Campus Event Universe of MIT Academy of Engineering

A frontend-only single-page experience for discovering everything happening at **MIT Academy of Engineering (MIT AOE), Alandi, Pune** — hackathons, cultural nights, workshops, sports and the clubs behind them.

Built with **React 19**, **Vite** and **Tailwind CSS v4**. Everything runs in the browser with local sample data and `localStorage` persistence — no backend, login or external API.

## Quick start

> Requires Node.js 20.19+ (or 22.12+). This machine has Node at `C:\Program Files\nodejs`.

```powershell
$env:Path = "C:\Program Files\nodejs;$env:Path"   # if `node` is not on PATH yet
npm install
npm run dev        # http://localhost:5173
```

Production build and local preview:

```powershell
npm run build
npm run preview    # http://localhost:4173
```

## What's inside

### Header
- Sticky glassmorphic navbar on a midnight-navy hero: official MIT AOE logo (stacked lockup on phones, horizontal lockup with divider + tagline from `sm` up) beside the **CAMPUSVERSE** wordmark.
- Scroll-spy links: Home · Discover · Events · Clubs · Departments · Campus Life.
- Command-palette search (`/`, `Ctrl/⌘ K` or the navbar button) across events, clubs and departments, with suggestion chips and an empty state.
- Notifications popover ("Campus radar") with unread badge and read state persisted on-device.
- Mobile / tablet drawer with numbered links and CTA; closes on link click, outside click or `Escape`.

### Hero — "Your Campus. Your Universe."
- Location eyebrow ("MIT Academy of Engineering · Alandi, Pune"), animated gradient headline with drawn underline, and the description:
  > From hackathons to cultural nights, discover everything happening at MIT AOE. Find your community, explore opportunities and make every campus moment count.
- CTAs: **Explore What's Happening** and **Discover Our Clubs**.
- Animated 3D orbital stage: neon orbit rings and spinning satellites, photo-textured glowing planet, tilted 3D glass portal showing a real campus photograph, floating white event cards (TECHNOVA 2026, RHYTHM NIGHT), "You're in! · DESIGNVERSE" saved toast, photo chip, and lime calendar / pink trophy / aqua CPU orbs. Subtle pointer parallax on desktop.
- Animated stats bar: **120+** events, **48+** clubs & communities, **8** departments.

### Campus activity strip
Seamless auto-scrolling marquee — Technology · Creativity · Cultural Celebrations · Sports · Workshops · Entrepreneurship — with gradient icons, edge fade mask and pause on hover.

### Discover + Featured event
- **Featured event — TECHNOVA 2026**: dark spotlight card with an animated conic-gradient border (`.feature-border` with `@property --cv-angle`), a subtle pointer-driven 3D tilt on mouse devices, a large event photograph with floating highlight chips and caption card, full metadata (date, time, venue, organising club), **Register Now** → *Registered — you're in!* with a confetti burst and friendly confirmation, an Interested toggle with live counter, mini-stats (registered / interested / hackathon hours) and a link that opens the detail dialog.
- **Upcoming events** directory (`#events`): instant search across event names, categories, clubs, venues, taglines and highlights; category pills with live counts — **All Events, Technology, Design, Cultural, Sports, Workshops, Entertainment** — that combine with the search query; responsive card grid; creative "lost in space" empty state with a **Reset filters** button; honest demo footnote.
- **Event cards** (six sample events): distinct photograph, category badge, registered indicator, bookmark toggle, title, short description, date, time, venue, organising club, full interested counter, interested toggle and **View Details**.
- Event cards open a detail dialog: large photograph, full description, highlights, date/time/venue/club tiles, **Register Now**, **Mark as interested** with counter, bookmark toggle and live counts.

### Event details dialog
- Bottom sheet on phones, centred two-column dialog on tablet/desktop with poster, category badge, bookmark toggle, description, highlights and details tiles.
- **Register Now** flips to *Registered — you're in!*, shows a friendly confirmation and a short confetti burst, and updates counters everywhere. **Mark as interested** is an `aria-pressed` toggle (+1 / −1) with an inline counter.
- Focus moves into the dialog, is trapped with `Tab` / `Shift+Tab`, returns to the trigger on close; closes via ×, backdrop click or `Escape`; page scroll is locked while open.

### Clubs & communities
- Dark section with six glass cards: DevSoc (Coding), Pixel & Paper (Design), Nritya (Dance), Hoops (Basketball), E-Cell (Entrepreneurship), Robotics — each with a real photo, category, member count and blurb.
- **See their events** filters the Discover directory by that club, resets the category to All Events and smooth-scrolls to `#events`. Each club is linked to one of the six sample events so every club filter returns a result.
- "Find your lane" sidebar lists activity categories.

### Departments
Eight departments (Computer, CSE — AI & ML, CSE — Data Science, IT, E&TC, Mechanical, Civil, Chemical) in a light bento grid with department icons, one-line focus areas and yearly event counts. Cards are informational (hover lift only, no fake click targets).

### Campus Life
- A 4-column bento gallery of real MIT AOE campus photographs (2×2 feature tile + photo tiles + gradient location/CTA tile), collapsing to 2 columns on tablet and a single column on phones.
- Location tile links to Google Maps for MIT Academy of Engineering, Alandi, Pune.

### Footer
- Gradient CTA panel ("Your next campus memory is one tap away.") with **Explore events** and **Discover clubs**.
- Brand column with description and external links (official site `mitaoe.ac.in`, map), Explore and Get involved anchor columns, Visit Us address block, and a bottom bar noting the demo nature of the sample content.

## Design system

- **Palette:** deep midnight navy `#101B4F`, electric blue `#1769FF`, vibrant purple `#9B5CFF`, neon pink `#FF568B`, aqua `#20C5E8`, lime accent `#D7FF65`, plus soft lavender and off-white section backgrounds. Dark midnight hero → light lavender/off-white content → deep navy clubs → light departments & campus → dark footer.
- **Typography:** **Space Grotesk** for display headings and **DM Sans** for body — both self-hosted via `@fontsource-variable` and bundled by Vite.
- **Motion:** CSS keyframes in `src/index.css` (float, orbit spin, aurora drift, twinkle, marquee, gradient pan, scan, rise, confetti, animated conic border, confirmation pop, bookmark pop) plus small React helpers — IntersectionObserver `Reveal`, rAF-throttled pointer parallax in `HeroVisual`, rAF-throttled pointer tilt in `FeaturedEvent`, and an animated `Counter`. No animation libraries.
- **Reduced motion:** `prefers-reduced-motion: reduce` disables or collapses animations, the marquee and smooth scrolling, and forces reveal content visible.
- **Responsive:** verified at 390 px (mobile), 820 px (tablet) and 1440 px (desktop) with no horizontal overflow.

## Project structure

```
index.html                     Page shell, meta / Open Graph tags, favicon
src/
  main.jsx                     React entry; imports bundled fonts + CSS
  App.jsx                      Page composition, query/category/modal state, club prefilter, scroll lock
  index.css                    Tailwind v4 @theme tokens, keyframes, component + hero stage styles
  data/
    site.js                    Stats, nav links, clubs, departments, campus gallery, notifications, maps URL
    events.js                  Six sample events + filter helper (search + category)
  lib/categories.js            Category keys, labels, icons and gradient recipes
  hooks/useEventStore.js       localStorage-backed registered/interested/bookmarked flags (campusverse:v1)
  components/
    Header.jsx                 Sticky glass navbar, scroll-spy, search trigger, notifications, mobile drawer
    Logo.jsx                   Official MIT AOE logo + CAMPUSVERSE lockup (responsive)
    SearchOverlay.jsx          Command-palette search across events, clubs, departments
    Hero.jsx                   Headline, description, CTAs, animated stats
    HeroVisual.jsx             3D orbital stage with floating cards, orbs, planet and portal
    ActivityStrip.jsx          Auto-scrolling campus activity marquee
    DiscoverSection.jsx        Section heading, featured panel slot, event directory + filters
    FeaturedEvent.jsx          TECHNOVA 2026 spotlight card (animated border, tilt, register flow)
    EventCard.jsx              Event card with poster, badge, bookmark, counters and actions
    EventModal.jsx             Accessible detail dialog with register / interested / bookmark + confetti
    ConfettiBurst.jsx          Dependency-free confetti burst shared by featured card and dialog
    ClubsSection.jsx           Club cards with category chips
    DepartmentsSection.jsx     Department bento grid
    CampusLife.jsx             Photo gallery bento
    Footer.jsx                 CTA panel + footer columns + bottom bar
    SectionHeading.jsx         Eyebrow / title / description helper
    Reveal.jsx                 IntersectionObserver scroll reveal
    Counter.jsx                Animated number counter
    Icons.jsx                  Inline SVG icon set
public/
  brand/                       Official MIT AOE logo SVGs (colour + white)
  campus/                      Real MIT AOE campus photographs
  posters/                     Event photographs for the six sample events (TECHNOVA 2026 … CREATOR'S JAM)
```

## Persistence

- Event registrations / interests / bookmarks: `localStorage` key **`campusverse:v1`** as per-event booleans, e.g. `{"technova-2026":{"registered":true,"interested":true,"bookmarked":true}}`. Counters are always derived as base count + flag (0 or 1), so repeated clicks and reloads never inflate numbers.
- Notification read state: `localStorage` key **`campusverse:notifications-read`**.
- Each of the six sample events is independent, so you can register for one, mark another as interested and bookmark a third.

## Accessibility

Skip link to main content, landmark elements, a single `h1`, labelled sections and dialogs, `aria-pressed` toggles, live regions for search/filter results, visible focus rings, keyboard-operable search (`/`, `Ctrl/⌘ K`, `Esc`) and dialogs, and reduced-motion support.

## Assets & content notes

- No brand assets were uploaded with the project, so the **official MIT AOE logo SVGs** and real **campus photographs** in `public/` were sourced from official MIT AOE web properties, and the event photographs in `public/posters/` come from MIT AOE event posters and stock photography (Unsplash, under the Unsplash License) for this redesign. Brand assets remain the property of MIT Academy of Engineering and their respective authors.
- All events, clubs, venues, counters, notifications and dates are fictional demo content for the 2027 season. The UI states this in the Discover footnote, the footer and the toast copy. Registration, bookmarks and interest counts are stored only in this browser — there is no login, payment, backend or calendar integration.

## Customising

- Colors, fonts, radii and shadows: `@theme` block at the top of `src/index.css`.
- Events and search behaviour: `src/data/events.js`.
- Stats, clubs, departments, gallery tiles, notifications and links: `src/data/site.js`.
- Section order: `src/App.jsx`.
