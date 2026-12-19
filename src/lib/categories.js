import { Sparkles, Code, Palette, Music, Trophy, Tools, Mic } from '../components/Icons.jsx'

/*
 * Category metadata — labels, icons and colour recipes per event category.
 * Class strings are written out in full so Tailwind can detect them.
 */
export const CATEGORIES = [
  'All',
  'Technology',
  'Design',
  'Cultural',
  'Sports',
  'Workshops',
  'Entertainment',
]

export const CATEGORY_META = {
  All: {
    icon: Sparkles,
    chip: 'bg-gradient-to-r from-midnight to-midnight-2 text-white',
    tabActive:
      'bg-gradient-to-r from-midnight to-midnight-2 text-white shadow-[0_14px_30px_-14px_rgba(11,16,53,0.9)]',
    dot: 'bg-ink',
  },
  Technology: {
    icon: Code,
    chip: 'bg-gradient-to-r from-elec to-grape text-white',
    tabActive:
      'bg-gradient-to-r from-elec to-grape text-white shadow-[0_14px_30px_-12px_rgba(23,105,255,0.9)]',
    dot: 'bg-elec',
  },
  Design: {
    icon: Palette,
    chip: 'bg-gradient-to-r from-neon to-grape text-white',
    tabActive:
      'bg-gradient-to-r from-neon to-grape text-white shadow-[0_14px_30px_-12px_rgba(255,86,139,0.9)]',
    dot: 'bg-neon',
  },
  Cultural: {
    icon: Music,
    chip: 'bg-gradient-to-r from-grape to-neon text-white',
    tabActive:
      'bg-gradient-to-r from-grape to-neon text-white shadow-[0_14px_30px_-12px_rgba(155,92,255,0.9)]',
    dot: 'bg-grape',
  },
  Sports: {
    icon: Trophy,
    chip: 'bg-lime text-midnight',
    tabActive:
      'bg-lime text-midnight shadow-[0_14px_30px_-12px_rgba(160,215,40,0.9)]',
    dot: 'bg-lime',
  },
  Workshops: {
    icon: Tools,
    chip: 'bg-gradient-to-r from-aqua to-elec text-white',
    tabActive:
      'bg-gradient-to-r from-aqua to-elec text-white shadow-[0_14px_30px_-12px_rgba(32,197,232,0.9)]',
    dot: 'bg-aqua',
  },
  Entertainment: {
    icon: Mic,
    chip: 'bg-gradient-to-r from-aqua via-grape to-neon text-white',
    tabActive:
      'bg-gradient-to-r from-aqua via-grape to-neon text-white shadow-[0_14px_30px_-12px_rgba(155,92,255,0.85)]',
    dot: 'bg-grape',
  },
}

export const categoryLabel = (category) => (category === 'All' ? 'All Events' : category)

export function categoryMeta(category) {
  return CATEGORY_META[category] ?? CATEGORY_META.All
}
