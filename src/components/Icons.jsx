/*
 * Icons — dependency-free stroke icon set for CAMPUSVERSE.
 * Decorative by default (aria-hidden) and inherits currentColor.
 */
function Svg({ children, className = 'h-5 w-5', filled = false, ...rest }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...rest}
    >
      {children}
    </svg>
  )
}

export const Sparkles = (p) => (
  <Svg {...p}>
    <path d="M12 3.2l1.9 5.6 5.6 1.9-5.6 1.9L12 18.2l-1.9-5.6-5.6-1.9 5.6-1.9L12 3.2z" />
    <path d="M19 15.6l.8 2.3 2.3.8-2.3.8-.8 2.3-.8-2.3-2.3-.8 2.3-.8.8-2.3z" />
  </Svg>
)

export const Star = (p) => (
  <Svg {...p}>
    <path d="M12 3.6l2.6 5.2 5.8.8-4.2 4.1 1 5.7-5.2-2.7-5.2 2.7 1-5.7-4.2-4.1 5.8-.8L12 3.6z" />
  </Svg>
)

export const Search = (p) => (
  <Svg {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="M16.4 16.4L21 21" />
  </Svg>
)

export const X = (p) => (
  <Svg {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Svg>
)

export const Calendar = (p) => (
  <Svg {...p}>
    <rect x="3" y="5" width="18" height="16" rx="3.5" />
    <path d="M8 3v4M16 3v4M3 10h18" />
  </Svg>
)

export const Clock = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.2v5l3.2 1.9" />
  </Svg>
)

export const MapPin = (p) => (
  <Svg {...p}>
    <path d="M12 21.2s7-5.7 7-11.2a7 7 0 1 0-14 0c0 5.5 7 11.2 7 11.2z" />
    <circle cx="12" cy="10" r="2.6" />
  </Svg>
)

export const Users = (p) => (
  <Svg {...p}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5" />
    <path d="M15.8 4.7a3.5 3.5 0 0 1 0 6.6M17.7 14.2c2.3.8 3.8 3 3.8 5.8" />
  </Svg>
)

export const Heart = ({ filled = false, ...p }) => (
  <Svg {...p} filled={filled} strokeWidth={filled ? undefined : 1.8}>
    <path d="M12 20.3s-7.8-4.7-7.8-10.4A4.6 4.6 0 0 1 12 6.5a4.6 4.6 0 0 1 7.8 3.4c0 5.7-7.8 10.4-7.8 10.4z" />
  </Svg>
)

export const Bookmark = ({ filled = false, ...p }) => (
  <Svg {...p} filled={filled} strokeWidth={filled ? undefined : 1.8}>
    <path d="M6.5 4h11a1 1 0 0 1 1 1v16l-6.5-4.3L5.5 21V5a1 1 0 0 1 1-1z" />
  </Svg>
)

export const Mic = (p) => (
  <Svg {...p}>
    <rect x="9" y="2.8" width="6" height="11" rx="3" />
    <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3.2M8.5 21.2h7" />
  </Svg>
)

export const RotateCcw = (p) => (
  <Svg {...p}>
    <path d="M3.8 12a8.2 8.2 0 1 0 2.5-5.9L3.6 8.4" />
    <path d="M3.6 3.9v4.5H8" />
  </Svg>
)

export const ArrowRight = (p) => (
  <Svg {...p}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </Svg>
)

export const ArrowUpRight = (p) => (
  <Svg {...p}>
    <path d="M7 17L17 7M8 7h9v9" />
  </Svg>
)

export const ArrowDown = (p) => (
  <Svg {...p}>
    <path d="M12 4v15M6 13l6 6 6-6" />
  </Svg>
)

export const ChevronRight = (p) => (
  <Svg {...p}>
    <path d="M9 5l7 7-7 7" />
  </Svg>
)

export const Ticket = (p) => (
  <Svg {...p}>
    <path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8z" />
    <path d="M14.5 6v2.2M14.5 10.9v2.2M14.5 15.8V18" />
  </Svg>
)

export const Check = (p) => (
  <Svg {...p}>
    <path d="M5 12.6l4.4 4.4L19 7.4" />
  </Svg>
)

export const Code = (p) => (
  <Svg {...p}>
    <path d="M8.5 8L4 12l4.5 4M15.5 8L20 12l-4.5 4M13.6 5.4l-3.2 13.2" />
  </Svg>
)

export const Palette = (p) => (
  <Svg {...p}>
    <path d="M12 21a9 9 0 1 1 9-9c0 2.2-1.8 3.1-3.5 3.1H16a2 2 0 0 0-1.5 3.3c.6.7.2 2.6-2.5 2.6z" />
    <circle cx="7.6" cy="11" r="1.15" fill="currentColor" stroke="none" />
    <circle cx="10.4" cy="7.2" r="1.15" fill="currentColor" stroke="none" />
    <circle cx="14.8" cy="7.8" r="1.15" fill="currentColor" stroke="none" />
    <circle cx="17.6" cy="11.6" r="1.15" fill="currentColor" stroke="none" />
  </Svg>
)

export const Music = (p) => (
  <Svg {...p}>
    <path d="M9 18V5.5l10-2V16" />
    <circle cx="6.5" cy="18" r="2.5" />
    <circle cx="16.5" cy="16" r="2.5" />
  </Svg>
)

export const Trophy = (p) => (
  <Svg {...p}>
    <path d="M8 4h8v5a4 4 0 0 1-8 0V4z" />
    <path d="M8 6H5.2a1.8 1.8 0 0 0 0 3.6H8M16 6h2.8a1.8 1.8 0 0 1 0 3.6H16" />
    <path d="M12 13v4M8.5 20.2h7M9.8 17h4.4v3.2H9.8z" />
  </Svg>
)

export const Bell = (p) => (
  <Svg {...p}>
    <path d="M18 9a6 6 0 1 0-12 0c0 6-2.4 7-2.4 7h16.8S18 15 18 9z" />
    <path d="M10 19.5a2.2 2.2 0 0 0 4 0" />
  </Svg>
)

export const Menu = (p) => (
  <Svg {...p}>
    <path d="M4 7h16M4 12h16M4 17h10" />
  </Svg>
)

export const Cpu = (p) => (
  <Svg {...p}>
    <rect x="6" y="6" width="12" height="12" rx="2.5" />
    <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
    <path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5" />
  </Svg>
)

export const Rocket = (p) => (
  <Svg {...p}>
    <path d="M12 15.5c-1.8-.5-3.2-1.9-3.8-3.8 1.2-4.5 4.6-7.6 9.8-8.3.5 5.2-2.4 8.8-6 9.8z" />
    <path d="M9 11.5L5.5 11c.6-1.6 1.7-2.6 3.3-3.2L12 6.5M12.5 15l.2 3.4c1.5-.7 2.4-1.8 2.9-3.4l-.1-2.4" />
    <circle cx="14.5" cy="9.5" r="1.4" />
    <path d="M8.2 15.8c-1.4.5-2.2 1.5-2.5 3.3 1.8-.3 2.8-1.1 3.3-2.5" />
  </Svg>
)

export const Tools = (p) => (
  <Svg {...p}>
    <path d="M14.5 6.5a3.8 3.8 0 0 0 4.9 4.9l-8.6 8.6a2.1 2.1 0 0 1-3-3l8.6-8.6" />
    <path d="M14.5 6.5l2.3-2.3a3.8 3.8 0 0 1 2.6 4.4" />
    <path d="M6.8 4.6l1.9 1.9M4.6 6.8l1.9 1.9" />
  </Svg>
)

export const Chart = (p) => (
  <Svg {...p}>
    <path d="M4 20V4M4 20h16" />
    <path d="M8 16v-4M12 16V8M16 16v-6.5M20 16V6" />
  </Svg>
)

export const Globe = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z" />
  </Svg>
)

export const Radio = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="2.2" />
    <path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2" />
  </Svg>
)

export const Gear = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="3.2" />
    <path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7" />
  </Svg>
)

export const Building = (p) => (
  <Svg {...p}>
    <path d="M4 21V8.5L12 4l8 4.5V21" />
    <path d="M2.5 21h19M8 21v-4.2h8V21M8 10.5h.01M12 10.5h.01M16 10.5h.01M8 14h.01M16 14h.01" />
  </Svg>
)

export const Flask = (p) => (
  <Svg {...p}>
    <path d="M9 3.5h6M10 3.5v6L4.8 18.4A1.7 1.7 0 0 0 6.3 21h11.4a1.7 1.7 0 0 0 1.5-2.6L14 9.5v-6" />
    <path d="M7.2 15h9.6" />
  </Svg>
)

export const Camera = (p) => (
  <Svg {...p}>
    <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.8l1.2-2h5l1.2 2h1.8A2.5 2.5 0 0 1 20 8.5v9A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-9z" />
    <circle cx="12" cy="12.8" r="3.4" />
  </Svg>
)

export const Send = (p) => (
  <Svg {...p}>
    <path d="M21 3L10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5 21 3z" />
  </Svg>
)

export const Bolt = (p) => (
  <Svg {...p}>
    <path d="M13 2.5L4.5 13.5H11l-1 8 8.5-11H12l1-8z" />
  </Svg>
)

export const Play = (p) => (
  <Svg {...p} filled>
    <path d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l11-6.8a.8.8 0 0 0 0-1.4l-11-6.8a.8.8 0 0 0-1.2.7z" />
  </Svg>
)

export const Instagram = (p) => (
  <Svg {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
  </Svg>
)

export const Linkedin = (p) => (
  <Svg {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" />
    <path d="M8 10.5V17M8 7.4v.1M12 17v-3.8a2.2 2.2 0 0 1 4.4 0V17M12 10.5V17" />
  </Svg>
)

export const Youtube = (p) => (
  <Svg {...p}>
    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
    <path d="M10.2 9.3l4.8 2.7-4.8 2.7V9.3z" fill="currentColor" stroke="none" />
  </Svg>
)

export const XSocial = (p) => (
  <Svg {...p}>
    <path d="M4.5 4.5l15 15M19.5 4.5l-15 15" />
  </Svg>
)

export const Facebook = (p) => (
  <Svg {...p}>
    <path d="M14.5 8.5h2.5V5h-2.5a4 4 0 0 0-4 4v2H8v3.5h2.5V21H14v-6.5h2.7l.5-3.5H14V9.3c0-.5.3-.8.5-.8z" />
  </Svg>
)

/* Registry used by data-driven lists */
export const ICON_MAP = {
  code: Code,
  palette: Palette,
  music: Music,
  trophy: Trophy,
  tools: Tools,
  rocket: Rocket,
  cpu: Cpu,
  chart: Chart,
  globe: Globe,
  radio: Radio,
  gear: Gear,
  building: Building,
  flask: Flask,
  camera: Camera,
  sparkles: Sparkles,
  star: Star,
  bolt: Bolt,
  calendar: Calendar,
  ticket: Ticket,
  bookmark: Bookmark,
  mic: Mic,
}
