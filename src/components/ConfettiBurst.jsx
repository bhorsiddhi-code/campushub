const CONFETTI = [
  { x: '-70px', y: '-58px', r: '-140deg', c: '#1769ff', d: 0 },
  { x: '-86px', y: '-16px', r: '90deg', c: '#9b5cff', d: 40 },
  { x: '-64px', y: '42px', r: '160deg', c: '#ff568b', d: 10 },
  { x: '-26px', y: '-72px', r: '-90deg', c: '#20c5e8', d: 70 },
  { x: '22px', y: '-78px', r: '120deg', c: '#d7ff65', d: 20 },
  { x: '62px', y: '-58px', r: '200deg', c: '#1769ff', d: 0 },
  { x: '88px', y: '-20px', r: '-110deg', c: '#ff568b', d: 60 },
  { x: '78px', y: '32px', r: '160deg', c: '#20c5e8', d: 30 },
  { x: '48px', y: '62px', r: '-160deg', c: '#9b5cff', d: 80 },
  { x: '6px', y: '70px', r: '100deg', c: '#d7ff65', d: 15 },
  { x: '-42px', y: '58px', r: '-80deg', c: '#ff568b', d: 50 },
  { x: '-90px', y: '16px', r: '220deg', c: '#20c5e8', d: 25 },
  { x: '38px', y: '-34px', r: '70deg', c: '#9b5cff', d: 90 },
  { x: '-38px', y: '-38px', r: '30deg', c: '#1769ff', d: 35 },
]

/*
 * ConfettiBurst — a short, dependency-free celebration around the centre
 * of its nearest positioned parent. Re-trigger with an incrementing key.
 */
export default function ConfettiBurst({ show, burstKey = 0 }) {
  if (!show) return null
  return (
    <div
      key={burstKey}
      className="pointer-events-none absolute left-1/2 top-1/2 z-30"
      aria-hidden="true"
    >
      {CONFETTI.map((c, i) => (
        <span
          key={i}
          className="confetti-bit"
          style={{ '--x': c.x, '--y': c.y, '--r': c.r, '--c': c.c, '--d': `${c.d}ms` }}
        />
      ))}
    </div>
  )
}
