import { ACTIVITY_ITEMS } from '../data/site.js'
import { ICON_MAP, Sparkles } from './Icons.jsx'

/*
 * ActivityStrip — full-bleed, infinitely scrolling campus activity ticker:
 * Technology · Creativity · Cultural Celebrations · Sports · Workshops ·
 * Entrepreneurship. Pauses on hover and respects reduced motion.
 */
export default function ActivityStrip() {
  return (
    <section aria-label="Campus activities at MIT AOE" className="activity-strip relative z-20">
      <div className="flex items-stretch">
        {/* Fixed label */}
        <div className="relative z-10 hidden shrink-0 items-center gap-2.5 border-r border-white/10 bg-[#070c28] px-6 lg:flex xl:pl-[max(2rem,calc((100vw-1280px)/2+2rem))] xl:pr-7">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-neon" />
          </span>
          <span className="font-display text-[0.7rem] font-bold uppercase tracking-[0.24em] text-white/85">
            Campus Pulse
          </span>
        </div>

        {/* Marquee */}
        <div className="marquee-wrap mask-fade-x relative min-w-0 flex-1 overflow-hidden">
          <div className="marquee" style={{ '--dur': '38s' }}>
            {[0, 1].map((group) => (
              <div
                key={group}
                className="marquee-group"
                aria-hidden={group === 1 ? 'true' : undefined}
              >
                {ACTIVITY_ITEMS.map((item) => {
                  const Icon = ICON_MAP[item.icon] ?? Sparkles
                  return (
                    <div key={`${group}-${item.label}`} className="strip-item">
                      <span
                        className="strip-icon"
                        style={{
                          '--bg': item.bg,
                          '--fg': item.fg ?? '#fff',
                          '--glow': item.glow,
                          color: item.fg ?? '#fff',
                          background: item.bg,
                        }}
                        aria-hidden="true"
                      >
                        <Icon className="h-[19px] w-[19px]" />
                      </span>
                      <span className="strip-label">{item.label}</span>
                      <Sparkles className="strip-star ml-4 h-4 w-4" aria-hidden="true" />
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
