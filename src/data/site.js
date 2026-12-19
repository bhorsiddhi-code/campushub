/*
 * CAMPUSVERSE — campus content for MIT Academy of Engineering (MIT AOE),
 * Alandi, Pune. Sample/ambient content is clearly labelled as such; campus
 * photographs and the MIT AOE logo live in /public and come from MIT AOE's
 * official web properties.
 */

export const STATS = [
  { value: 120, suffix: '+', label: 'Events every year', sub: 'Fests, hackathons, workshops & more' },
  { value: 48, suffix: '+', label: 'Clubs & communities', sub: 'Tech, culture, design, sport & service' },
  { value: 8, suffix: '', label: 'Departments', sub: 'Engineering, computing & sciences' },
]

export const ACTIVITY_ITEMS = [
  {
    label: 'Technology',
    icon: 'code',
    bg: 'linear-gradient(140deg, #20c5e8, #1769ff)',
    glow: 'rgba(23,105,255,0.75)',
  },
  {
    label: 'Creativity',
    icon: 'palette',
    bg: 'linear-gradient(140deg, #ff7aa8, #ff568b)',
    glow: 'rgba(255,86,139,0.75)',
  },
  {
    label: 'Cultural Celebrations',
    icon: 'music',
    bg: 'linear-gradient(140deg, #b58cff, #9b5cff)',
    glow: 'rgba(155,92,255,0.8)',
  },
  {
    label: 'Sports',
    icon: 'trophy',
    bg: 'linear-gradient(140deg, #e6ff8f, #d7ff65)',
    fg: '#101b4f',
    glow: 'rgba(215,255,101,0.6)',
  },
  {
    label: 'Workshops',
    icon: 'tools',
    bg: 'linear-gradient(140deg, #4f8dff, #1769ff)',
    glow: 'rgba(23,105,255,0.75)',
  },
  {
    label: 'Entrepreneurship',
    icon: 'rocket',
    bg: 'linear-gradient(140deg, #45dcf7, #20c5e8)',
    fg: '#0b1035',
    glow: 'rgba(32,197,232,0.7)',
  },
]

export const CLUBS = [
  {
    name: 'DevSoc',
    full: 'Coding Club',
    category: 'Technology',
    members: '180+',
    tagline: 'Build, break and ship together — from first commits to hackathon podiums.',
    photo: '/posters/code-sprint.jpg',
    accent: 'from-elec to-grape',
    tint: 'rgba(23,105,255,0.55)',
    icon: 'code',
    search: 'DevSoc',
  },
  {
    name: 'Pixel & Paper',
    full: 'Design Club',
    category: 'Creativity',
    members: '90+',
    tagline: 'Design systems, posters, UI jams and everything in between.',
    photo: '/posters/designverse.jpg',
    accent: 'from-neon to-grape',
    tint: 'rgba(255,86,139,0.5)',
    icon: 'palette',
    search: 'Pixel',
  },
  {
    name: 'Nritya',
    full: 'Dance Crew',
    category: 'Cultural',
    members: '120+',
    tagline: 'Classical, folk and street — five crews, one stage, zero boundaries.',
    photo: '/campus/life-3.webp',
    accent: 'from-grape to-neon',
    tint: 'rgba(155,92,255,0.55)',
    icon: 'music',
    search: 'Nritya',
  },
  {
    name: 'Hoops Club',
    full: 'Basketball & more',
    category: 'Sports',
    members: '140+',
    tagline: 'Floodlit 3x3 nights, morning drills and a bench that never sits still.',
    photo: '/campus/life-7.webp',
    accent: 'from-lime to-aqua',
    tint: 'rgba(32,197,232,0.45)',
    icon: 'trophy',
    search: 'Hoops',
  },
  {
    name: 'E-Cell',
    full: 'Entrepreneurship Cell',
    category: 'Innovation',
    members: '110+',
    tagline: 'Founder stories, pitch nights, creator jams and the messy middle of building.',
    photo: '/posters/creators-jam.jpg',
    accent: 'from-aqua to-elec',
    tint: 'rgba(32,197,232,0.5)',
    icon: 'rocket',
    search: 'E-Cell',
  },
  {
    name: 'Robotics Club',
    full: 'Robotics & Automation',
    category: 'Technology',
    members: '85+',
    tagline: 'Bots, rovers and late-night debugging in the Innovation Lab.',
    photo: '/campus/life-2.webp',
    accent: 'from-elec to-aqua',
    tint: 'rgba(23,105,255,0.55)',
    icon: 'cpu',
    search: 'Robotics',
  },
]

export const DEPARTMENTS = [
  {
    name: 'Computer Engineering',
    short: 'CE',
    tagline: 'Core computing, software systems and everything that ships.',
    events: 28,
    icon: 'code',
    color: '#1769ff',
    tint: 'rgba(23,105,255,0.12)',
  },
  {
    name: 'CSE — AI & ML',
    short: 'AI',
    tagline: 'Intelligent systems, deep learning and applied AI labs.',
    events: 22,
    icon: 'cpu',
    color: '#9b5cff',
    tint: 'rgba(155,92,255,0.13)',
  },
  {
    name: 'CSE — Data Science',
    short: 'DS',
    tagline: 'Storytelling with data, analytics and decision science.',
    events: 16,
    icon: 'chart',
    color: '#20c5e8',
    tint: 'rgba(32,197,232,0.14)',
  },
  {
    name: 'Information Technology',
    short: 'IT',
    tagline: 'Networks, cloud, cybersecurity and modern web platforms.',
    events: 18,
    icon: 'globe',
    color: '#1769ff',
    tint: 'rgba(23,105,255,0.12)',
  },
  {
    name: 'Electronics & Telecom',
    short: 'E&TC',
    tagline: 'Signals, embedded systems, IoT and VLSI design.',
    events: 14,
    icon: 'radio',
    color: '#ff568b',
    tint: 'rgba(255,86,139,0.12)',
  },
  {
    name: 'Mechanical Engineering',
    short: 'MECH',
    tagline: 'Design, robotics, thermal systems and motorsport builds.',
    events: 15,
    icon: 'gear',
    color: '#ff8a3d',
    tint: 'rgba(255,138,61,0.13)',
  },
  {
    name: 'Civil Engineering',
    short: 'CIVIL',
    tagline: 'Smart infrastructure, sustainability and site innovation.',
    events: 9,
    icon: 'building',
    color: '#6fcf4a',
    tint: 'rgba(111,207,74,0.14)',
  },
  {
    name: 'Chemical Engineering',
    short: 'CHEM',
    tagline: 'Process design, green chemistry and lab-to-industry ideas.',
    events: 8,
    icon: 'flask',
    color: '#9b5cff',
    tint: 'rgba(155,92,255,0.13)',
  },
]

/*
 * Gallery bento tiles. `cls` controls the responsive grid footprint:
 * a 4-column bento on desktop (2x2 feature, six 1x1 tiles), 2 columns on
 * tablet and a single column on phones.
 */
export const CAMPUS_GALLERY = [
  {
    src: '/campus/life-3.webp',
    title: 'Cultural nights',
    text: 'Main stage, lights down, the whole campus in one frame.',
    cls: 'sm:col-span-2 lg:row-span-2 aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto',
    featured: true,
    position: 'center 32%',
  },
  {
    src: '/campus/life-2.webp',
    title: 'Robotics wins',
    text: 'Robofest podiums & prize cheques.',
    cls: 'aspect-[4/3] lg:aspect-auto',
    position: 'center 30%',
  },
  {
    src: '/campus/life-6.webp',
    title: 'Fest finale',
    text: 'Confetti, cheers and a hall full of friends.',
    cls: 'aspect-[4/3] lg:aspect-auto',
  },
  {
    src: '/campus/life-1.webp',
    title: 'Palm-lined walks',
    text: 'The everyday commute.',
    cls: 'aspect-[4/3] lg:aspect-auto',
  },
  {
    src: '/campus/life-7.webp',
    title: 'Sports ground',
    text: 'Kho-kho, cricket & match days.',
    cls: 'aspect-[4/3] lg:aspect-auto',
  },
  {
    src: '/campus/life-5.webp',
    title: 'Library hours',
    text: 'Quiet corners and big ideas.',
    cls: 'aspect-[4/3] lg:aspect-auto',
  },
  {
    src: '/campus/life-9.webp',
    title: 'Campus carnivals',
    text: 'Stunt shows, food stalls & surprise acts.',
    cls: 'aspect-[4/3] lg:aspect-auto',
  },
]

/* Official maps lookup for the MIT AOE campus at Alandi, Pune. */
export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=MIT+Academy+of+Engineering+Alandi+Pune'

export const NOTIFICATIONS = [
  {
    id: 'n1',
    tone: 'blue',
    icon: 'rocket',
    title: 'TECHNOVA 2026 registrations are open',
    text: 'Flagship tech fest · Feb 20–21 · Innovation Hub, Block C',
    time: '12 min ago',
    eventId: 'technova-2026',
  },
  {
    id: 'n2',
    tone: 'pink',
    icon: 'star',
    title: 'RHYTHM NIGHT line-up drops Friday',
    text: 'Dance, live music and an open floor under the stars.',
    time: '2 hours ago',
    eventId: 'rhythm-night',
  },
  {
    id: 'n3',
    tone: 'lime',
    icon: 'trophy',
    title: 'Campus Premier League — team slots filling fast',
    text: 'Register your department squad before the draws close.',
    time: 'Yesterday',
    eventId: 'campus-premier-league',
  },
  {
    id: 'n4',
    tone: 'aqua',
    icon: 'sparkles',
    title: 'Your weekly campus radar is ready',
    text: '6 events picked for you across tech, design, culture, sport, workshops & entertainment.',
    time: 'Mon',
    eventId: null,
  },
]

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Discover', href: '#discover' },
  { label: 'Events', href: '#events' },
  { label: 'Clubs', href: '#clubs' },
  { label: 'Departments', href: '#departments' },
  { label: 'Campus Life', href: '#campus-life' },
]
