import { useCallback, useRef } from 'react'
import { ArrowUpRight, Calendar, Check, Cpu, MapPin, Trophy } from './Icons.jsx'

/*
 * HeroVisual — an animated 3D "campus universe": a glowing planet textured
 * with a real MIT AOE campus photograph, neon orbit rings with travelling
 * satellites, a tilted glass portal showing the actual campus building, and
 * floating event cards, icon orbs and a campus-life photo chip.
 *
 * Pointer movement drives per-layer parallax through CSS custom properties.
 */
export default function HeroVisual({ onOpenEvent }) {
  const stageRef = useRef(null)
  const frameRef = useRef(0)

  const handleMove = useCallback((e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return
    const el = stageRef.current
    if (!el) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const rect = el.getBoundingClientRect()
    const mx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const my = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    cancelAnimationFrame(frameRef.current)
    frameRef.current = requestAnimationFrame(() => {
      el.style.setProperty('--mx', Math.max(-1, Math.min(1, mx)).toFixed(3))
      el.style.setProperty('--my', Math.max(-1, Math.min(1, my)).toFixed(3))
    })
  }, [])

  const resetTilt = useCallback(() => {
    const el = stageRef.current
    if (!el) return
    el.style.setProperty('--mx', '0')
    el.style.setProperty('--my', '0')
  }, [])

  const open = (id) => onOpenEvent?.(id)

  const goToEvents = () => {
    document.getElementById('events')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div
      ref={stageRef}
      className="hero-stage"
      onPointerMove={handleMove}
      onPointerLeave={resetTilt}
      role="group"
      aria-label="Animated 3D campus illustration with floating event highlights"
    >
      {/* ---------- Orbit ring system ---------- */}
      <div className="stage-orbits" aria-hidden="true">
        <div className="orbit-plane">
          <div className="orbit-spin is-reverse" style={{ '--inset': '6%', '--dur': '38s' }}>
            <div className="orbit-ring ring-a" />
            <span className="orbit-sat" style={{ '--sat': '#d7ff65' }} />
          </div>
          <div className="orbit-spin" style={{ '--inset': '0%', '--dur': '24s' }}>
            <div className="orbit-ring ring-b" />
            <span className="orbit-sat" style={{ '--sat': '#20c5e8' }} />
            <span className="orbit-sat" style={{ '--sat': '#ff568b', top: '0%', left: '50%' }} />
          </div>
          <div className="orbit-spin is-reverse" style={{ '--inset': '20%', '--dur': '30s' }}>
            <div className="orbit-ring ring-c" />
            <span className="orbit-sat" style={{ '--sat': '#9b5cff', top: '0%', left: '50%' }} />
          </div>
        </div>
      </div>

      {/* ---------- Glowing campus planet ---------- */}
      <div className="planet-halo" aria-hidden="true" />
      <div className="planet" aria-hidden="true">
        <img src="/campus/campus-8.jpg" alt="" />
      </div>

      {/* ---------- 3D campus portal ---------- */}
      <div className="portal">
        <div className="portal-float">
          <div className="portal-tilt">
            <div className="portal-layer layer-back" aria-hidden="true" />
            <div className="portal-layer layer-mid" aria-hidden="true" />

            <a
              href="#campus-life"
              className="portal-card block"
              aria-label="MIT AOE campus, Alandi, Pune — explore campus life"
            >
              <div className="portal-photo">
                <img
                  src="/campus/campus-8.jpg"
                  alt="The MIT Academy of Engineering campus building at Alandi, Pune"
                  width="600"
                  height="710"
                />
                <span className="portal-scan" aria-hidden="true" />
                <div className="portal-chip">
                  <span className="portal-pill">
                    <MapPin className="h-[1.7cqw] w-[1.7cqw] min-h-2.5 min-w-2.5 text-lime" />
                    MIT AOE · Alandi, Pune
                  </span>
                  <span className="portal-live">
                    <span className="pulse-dot" />
                    Live
                  </span>
                </div>
                <div className="portal-info">
                  <p className="portal-kicker">Home base</p>
                  <p className="portal-title">Where it all happens.</p>
                  <p className="portal-meta">
                    <span>Est. 1999</span>
                    <span className="h-1 w-1 rounded-full bg-white/40" />
                    <span>Pune, Maharashtra</span>
                  </p>
                </div>
                <span className="portal-cta" aria-hidden="true">
                  <ArrowUpRight className="h-[3.2cqw] w-[3.2cqw] min-h-3.5 min-w-3.5" />
                </span>
              </div>
            </a>

            <div className="portal-floor" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* ---------- Floating event card: TECHNOVA 2026 ---------- */}
      <div className="stage-item fc-slot" style={{ left: '-2%', top: '2%', '--depth': 1.5 }}>
        <div className="floaty" style={{ '--dur': '6.8s' }}>
          <button
            type="button"
            className="fc"
            onClick={() => open('technova-2026')}
            style={{
              '--badge': 'linear-gradient(100deg, #1769ff, #8b5cff)',
              '--tint': 'rgba(23,105,255,0.2)',
            }}
            aria-label="TECHNOVA 2026 — view event details"
          >
            <span className="fc-head">
              <span className="fc-date">
                <Calendar className="h-[1.9cqw] w-[1.9cqw] min-h-2.5 min-w-2.5" />
                Feb 20–21
              </span>
              <span className="fc-tag">Technology</span>
            </span>
            <span className="fc-body">
              <img className="fc-thumb" src="/posters/technova-2026.jpg" alt="" />
              <span className="min-w-0">
                <span className="fc-title block">TECHNOVA 2026</span>
                <span className="fc-sub block">Flagship tech fest · DevSoc</span>
              </span>
            </span>
            <span className="fc-foot">
              <span className="fc-avatars" aria-hidden="true">
                <span style={{ '--av': '#1769ff' }}>A</span>
                <span style={{ '--av': '#9b5cff' }}>R</span>
                <span style={{ '--av': '#ff568b' }}>S</span>
                <span style={{ '--av': '#20c5e8' }}>+</span>
              </span>
              <span className="fc-going">
                <b>412+</b> registered
              </span>
            </span>
          </button>
        </div>
      </div>

      {/* ---------- Floating event card: RHYTHM NIGHT ---------- */}
      <div className="stage-item fc-slot" style={{ right: '-2%', top: '35%', '--depth': 1.1 }}>
        <div className="floaty" style={{ '--dur': '7.6s', '--delay': '-2.2s', '--rot': '2deg' }}>
          <button
            type="button"
            className="fc"
            onClick={() => open('rhythm-night')}
            style={{
              '--badge': 'linear-gradient(100deg, #ff568b, #9b5cff)',
              '--tint': 'rgba(255,86,139,0.2)',
            }}
            aria-label="RHYTHM NIGHT — view event details"
          >
            <span className="fc-head">
              <span className="fc-date">
                <Calendar className="h-[1.9cqw] w-[1.9cqw] min-h-2.5 min-w-2.5" />
                Mar 6
              </span>
              <span className="fc-tag">Cultural</span>
            </span>
            <span className="fc-body">
              <img className="fc-thumb" src="/posters/rhythm-night.jpg" alt="" />
              <span className="min-w-0">
                <span className="fc-title block">RHYTHM NIGHT</span>
                <span className="fc-sub block">Dance &amp; music · Nritya</span>
              </span>
            </span>
            <span className="fc-foot">
              <span className="fc-avatars" aria-hidden="true">
                <span style={{ '--av': '#ff568b' }}>M</span>
                <span style={{ '--av': '#9b5cff' }}>K</span>
                <span style={{ '--av': '#20c5e8' }}>I</span>
                <span style={{ '--av': '#1769ff' }}>+</span>
              </span>
              <span className="fc-going">
                <b>654+</b> interested
              </span>
            </span>
          </button>
        </div>
      </div>

      {/* ---------- Confirmation toast ---------- */}
      <div className="stage-item" style={{ left: '0%', bottom: '1.5%', width: '48%', '--depth': 1.8 }}>
        <div className="floaty" style={{ '--dur': '8.2s', '--delay': '-1s', '--rot': '-1.2deg' }}>
          <button
            type="button"
            className="fc-toast"
            onClick={() => open('designverse')}
            aria-label="You're in for DESIGNVERSE on Feb 27 — view event details"
          >
            <span className="fc-toast-icon" aria-hidden="true">
              <Check
                className="h-[3.4cqw] w-[3.4cqw] min-h-3.5 min-w-3.5"
                strokeWidth="2.6"
              />
            </span>
            <span className="min-w-0 text-left">
              <span className="fc-toast-kicker block">You&rsquo;re in! · Feb 27</span>
              <span className="fc-toast-title block">DESIGNVERSE</span>
            </span>
            <span className="fc-toast-live hidden sm:inline">Saved</span>
          </button>
        </div>
      </div>

      {/* ---------- Campus-life photo chip ---------- */}
      <div className="stage-item" style={{ right: '1%', bottom: '2%', width: '24%', '--depth': 1.3 }}>
        <div className="floaty" style={{ '--dur': '7s', '--delay': '-3s', '--rot': '5deg' }}>
          <a href="#campus-life" className="photo-chip block" aria-label="See cultural nights at MIT AOE">
            <img
              src="/campus/life-3.webp"
              alt="Students performing on stage during a cultural night at MIT AOE"
              loading="eager"
            />
            <span className="photo-chip-cap">
              <span>Cultural night</span>
              <span className="h-1.5 w-1.5 rounded-full bg-neon" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>

      {/* ---------- Floating calendar icon ---------- */}
      <div className="stage-item" style={{ top: '1%', right: '5%', '--depth': 2.2 }}>
        <div className="floaty" style={{ '--dur': '5.8s', '--delay': '-1.5s' }}>
          <button
            type="button"
            className="orb"
            onClick={goToEvents}
            style={{
              '--orb': 'linear-gradient(145deg, #eaff9a, #d7ff65)',
              '--glow': 'rgba(215,255,101,0.75)',
              color: '#101b4f',
            }}
            aria-label="Jump to the campus event calendar"
          >
            <Calendar />
          </button>
        </div>
      </div>

      {/* ---------- Floating trophy icon ---------- */}
      <div className="stage-item" style={{ left: '-3%', top: '41%', '--depth': 1.9 }}>
        <div className="floaty" style={{ '--dur': '6.4s', '--delay': '-2.8s' }}>
          <button
            type="button"
            className="orb"
            onClick={() => open('campus-premier-league')}
            style={{
              '--orb': 'linear-gradient(145deg, #ff7aa5, #9b5cff)',
              '--glow': 'rgba(255,86,139,0.8)',
            }}
            aria-label="CAMPUS PREMIER LEAGUE — view sports event"
          >
            <Trophy />
          </button>
        </div>
      </div>

      {/* ---------- Floating technology icon ---------- */}
      <div className="stage-item" style={{ left: '50%', bottom: '2%', '--depth': 2.4 }}>
        <div className="floaty" style={{ '--dur': '5.4s', '--delay': '-0.6s' }}>
          <button
            type="button"
            className="orb"
            onClick={() => open('code-sprint')}
            style={{
              '--orb': 'linear-gradient(145deg, #20c5e8, #1769ff)',
              '--glow': 'rgba(32,197,232,0.85)',
            }}
            aria-label="CODE SPRINT — view workshop event"
          >
            <Cpu />
          </button>
        </div>
      </div>
    </div>
  )
}
