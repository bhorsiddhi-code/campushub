/*
 * Sample campus data for the CAMPUSVERSE event discovery experience.
 * Everything here is fictional demo content and stored locally — six events
 * across six categories, with TECHNOVA 2026 as the featured pick.
 */
export const EVENTS = [
  {
    id: 'technova-2026',
    title: 'TECHNOVA 2026',
    titleMain: 'TECHNOVA',
    titleAccent: '2026',
    category: 'Technology',
    club: 'DevSoc · Coding Club',
    clubShort: 'DS',
    featured: true,
    image: '/posters/technova-2026.jpg',
    imagePosition: 'center 42%',
    imageAlt: 'A packed keynote hall lit by blue and violet lights at TECHNOVA 2026',
    dateShort: 'Feb 20–21, 2027',
    dateFull: 'Feb 20 – 21, 2027',
    dayLabel: 'Sat – Sun',
    dateMonth: 'Feb',
    dateDay: '20',
    timeShort: '9 AM – 9 PM',
    timeFull: '9:00 AM – 9:00 PM',
    timeSub: 'Two days · Doors open 8:30 AM',
    venue: 'Innovation Hub, Block C',
    tagline: 'The flagship tech festival of MIT AOE.',
    blurb:
      'Two electric days of hackathons, robot battles, AI showcases and a startup expo — all under one roof.',
    description:
      'TECHNOVA 2026 is MIT AOE’s flagship technology festival — two packed days of building, breaking and showing off. Kick off with a 24-hour hackathon, step into the robot arena, try the AI demo alley and meet student founders at the startup expo. Whether you come to compete, recruit a team or simply see what your campus can build, there is a track for you. Entry is free with your student ID.',
    highlights: ['24-hour hackathon', 'Robot arena', 'AI demo alley', 'Startup expo'],
    featureKicker: 'Feb 20–21 · Innovation Hub, Block C · Two days',
    featureHeroLine: 'Day 1 — Opening keynote & hackathon kick-off',
    featureHeroMeta: '9:00 AM · Innovation Hub, Block C',
    featureEntry: 'Free entry',
    fact: { value: '24h', label: 'Hackathon' },
    registered: 412,
    interested: 1286,
  },
  {
    id: 'designverse',
    title: 'DESIGNVERSE',
    category: 'Design',
    club: 'Pixel & Paper · Design Club',
    clubShort: 'PP',
    image: '/posters/designverse.jpg',
    imagePosition: 'center 45%',
    imageAlt: 'Colour swatches, a sketchbook and a tablet with interface sketches at DESIGNVERSE',
    dateShort: 'Feb 27, 2027',
    dateFull: 'Feb 27, 2027',
    dayLabel: 'Saturday',
    timeShort: '10 AM – 5 PM',
    timeFull: '10:00 AM – 5:00 PM',
    timeSub: 'One day · Drop in anytime',
    venue: 'Design Studio, Block A',
    blurb:
      'A full-day celebration of visual design — identity critiques, live portfolio reviews and a poster jam.',
    description:
      'DESIGNVERSE turns the Design Studio into a playground for anyone who loves making things look and feel right. Sit in on portfolio reviews with working designers, join a 90-minute brand sprint, experiment with type and motion, and leave with a fresh case study for your portfolio. Bring a laptop or a sketchbook — every tool, print credit and snack is on us.',
    highlights: ['Portfolio reviews', 'Brand sprint', 'Poster wall'],
    registered: 96,
    interested: 342,
  },
  {
    id: 'rhythm-night',
    title: 'RHYTHM NIGHT',
    category: 'Cultural',
    club: 'Nritya · Dance Crew',
    clubShort: 'ND',
    image: '/posters/rhythm-night.jpg',
    imagePosition: 'center 28%',
    imageAlt: 'A dancer mid-performance under dramatic stage lighting at RHYTHM NIGHT',
    dateShort: 'Mar 6, 2027',
    dateFull: 'Mar 6, 2027',
    dayLabel: 'Saturday',
    timeShort: '6:30 PM – 10 PM',
    timeFull: '6:30 PM – 10:00 PM',
    timeSub: 'One night · Open-air stage',
    venue: 'Open Air Theatre',
    blurb:
      'Dance, live music and spoken word under the stars — the cultural night the whole campus waits for.',
    description:
      'RHYTHM NIGHT takes over the Open Air Theatre for one electric evening of dance, music and spoken word. Expect classical meets street, a battle round between departments, a live band closing set and an open floor where everyone dances. Gates open at 6:00 PM — carry your student ID and grab a seat on the lawn early.',
    highlights: ['Live band finale', 'Dept. dance battle', 'Open floor'],
    registered: 187,
    interested: 654,
  },
  {
    id: 'code-sprint',
    title: 'CODE SPRINT',
    category: 'Workshops',
    club: 'Robotics Club',
    clubShort: 'RC',
    image: '/posters/code-sprint.jpg',
    imagePosition: 'center 45%',
    imageAlt: 'Two students pair-programming on a laptop during a CODE SPRINT workshop',
    dateShort: 'Mar 13, 2027',
    dateFull: 'Mar 13, 2027',
    dayLabel: 'Saturday',
    timeShort: '9 AM – 6 PM',
    timeFull: '9:00 AM – 6:00 PM',
    timeSub: 'One day · Beginner friendly',
    venue: 'Innovation Lab, Block C',
    blurb:
      'A hands-on coding workshop — ship a working mini-app in a day with mentors beside you.',
    description:
      'CODE SPRINT is a learn-by-building workshop for coders of every level. Pick a track — web apps, Python automation or intro to competitive programming — and work through guided sprints with mentors from the Robotics Club and DevSoc. No slide marathons: you will write code from the first hour and demo a working mini-app before you leave. Bring a laptop and charger; lunch and starter kits are included.',
    highlights: ['3 learning tracks', 'Mentor desk', 'Demo showcase'],
    registered: 74,
    interested: 268,
  },
  {
    id: 'campus-premier-league',
    title: 'CAMPUS PREMIER LEAGUE',
    category: 'Sports',
    club: 'Hoops Club · Sports Council',
    clubShort: 'HC',
    image: '/posters/campus-premier-league.jpg',
    imagePosition: 'center 50%',
    imageAlt: 'A basketball dropping through the hoop during a floodlit Campus Premier League match',
    dateShort: 'Mar 20, 2027',
    dateFull: 'Mar 20, 2027',
    dayLabel: 'Saturday',
    timeShort: '8 AM – 7 PM',
    timeFull: '8:00 AM – 7:00 PM',
    timeSub: 'One day · Finals under lights',
    venue: 'Campus Sports Ground',
    blurb:
      'The ultimate inter-department showdown — basketball, football and volleyball finals with a courtside DJ.',
    description:
      'CAMPUS PREMIER LEAGUE brings every department together for a day of sport and serious bragging rights. Teams battle it out across basketball, football and volleyball, with knockout rounds through the morning and floodlit finals in the evening. Register a full squad, sign up as a free agent, or just bring your loudest voice — a courtside DJ and food stalls keep the energy high all day.',
    highlights: ['3 team sports', 'Floodlit finals', 'Free-agent pool'],
    registered: 240,
    interested: 712,
  },
  {
    id: 'creators-jam',
    title: "CREATOR'S JAM",
    category: 'Entertainment',
    club: 'E-Cell · Creators Guild',
    clubShort: 'EC',
    image: '/posters/creators-jam.jpg',
    imagePosition: 'center 45%',
    imageAlt: 'A microphone in sharp focus against warm stage lights at CREATOR\'S JAM',
    dateShort: 'Mar 27, 2027',
    dateFull: 'Mar 27, 2027',
    dayLabel: 'Saturday',
    timeShort: '5 PM – 9 PM',
    timeFull: '5:00 PM – 9:00 PM',
    timeSub: 'One evening · Open mic sign-ups from 4:30 PM',
    venue: 'Student Plaza Amphitheatre',
    blurb:
      'Open mic, reel screenings, live art and music — a stage for every kind of campus creator.',
    description:
      'CREATOR\'S JAM is an evening built for the people who make things: singers, storytellers, filmmakers, designers, photographers and meme-makers. The first half is an open-mic and screening showcase; the second half is a collaborative jam where creators claim a prompt and make something new in 45 minutes. Come to perform, bring a reel to screen, or simply hang out and vote for your favourite act.',
    highlights: ['Open mic', 'Reel screenings', '45-min jam'],
    registered: 118,
    interested: 431,
  },
]

export const FEATURED_EVENT = EVENTS.find((event) => event.featured) ?? EVENTS[0]

/*
 * Instant, case-insensitive search across event names, categories, clubs,
 * venues (plus descriptions and highlights for extra discoverability) and
 * an AND-combined category filter.
 */
export function filterEvents(events, query, category) {
  const needle = query.trim().toLowerCase()
  return events.filter((event) => {
    const matchesCategory = category === 'All' || event.category === category
    const haystack = [
      event.title,
      event.category,
      event.club,
      event.clubShort,
      event.venue,
      event.tagline,
      event.blurb,
      event.description,
      ...(event.highlights ?? []),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
    const matchesQuery = !needle || haystack.includes(needle)
    return matchesCategory && matchesQuery
  })
}
