import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { DEPARTMENTS } from '../data/site.js'
import { Calendar, ICON_MAP, Sparkles } from './Icons.jsx'

/*
 * DepartmentsSection — light, airy grid of MIT AOE departments that host
 * events through the year. Each card carries its own accent colour.
 */
export default function DepartmentsSection() {
  return (
    <section
      id="departments"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#f7f8fd_0%,#ffffff_55%,#f4f2ff_100%)] section-pad"
    >
      {/* Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-50 [mask-image:radial-gradient(70%_60%_at_50%_40%,#000_10%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 top-10 h-[420px] w-[420px] rounded-full bg-aqua/20 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-28 bottom-0 h-[380px] w-[380px] rounded-full bg-grape/20 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <SectionHeading
          align="center"
          eyebrow="Departments"
          title={
            <>
              Eight departments.{' '}
              <br />
              <span className="text-gradient">One campus.</span>
            </>
          }
          description="From Computer Engineering to Chemical Engineering — meet the schools powering this season's talks, hackathons, workshops and showcases."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {DEPARTMENTS.map((dept, i) => {
            const Icon = ICON_MAP[dept.icon] ?? Sparkles
            return (
              <Reveal key={dept.name} delay={(i % 4) * 80} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-white bg-white p-5 shadow-[0_24px_54px_-40px_rgba(11,16,53,0.45)] ring-1 ring-ink/[0.035] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_34px_64px_-32px_rgba(23,105,255,0.45)]">
                  {/* Coloured top edge on hover */}
                  <span
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] scale-x-50 opacity-0 transition-all duration-500 group-hover:scale-x-100 group-hover:opacity-100"
                    style={{
                      background: `linear-gradient(90deg, ${dept.color}, #9b5cff, #ff568b)`,
                    }}
                    aria-hidden="true"
                  />
                  {/* Soft corner glow */}
                  <span
                    className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-80 blur-2xl transition-all duration-500 group-hover:scale-125 group-hover:opacity-100"
                    style={{ background: dept.tint }}
                    aria-hidden="true"
                  />

                  <div className="relative flex items-start justify-between gap-3">
                    <span
                      className="grid h-12 w-12 place-items-center rounded-2xl text-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105"
                      style={{
                        background: `linear-gradient(145deg, ${dept.color}, #101b4f 130%)`,
                        boxShadow: `0 14px 28px -12px ${dept.color}`,
                      }}
                    >
                      <Icon className="h-[22px] w-[22px]" />
                    </span>
                    <span className="rounded-full border border-line bg-mist px-2.5 py-1 font-display text-[0.62rem] font-bold uppercase tracking-[0.16em] text-slate">
                      {dept.short}
                    </span>
                  </div>

                  <h3 className="relative mt-5 font-display text-[1.1rem] font-bold leading-[1.15] tracking-[-0.025em] text-ink">
                    {dept.name}
                  </h3>
                  <p className="relative mt-2 flex-1 text-[0.86rem] leading-relaxed text-slate">
                    {dept.tagline}
                  </p>

                  <div className="relative mt-5 flex items-center justify-between gap-2 border-t border-line pt-3.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate">
                      <Calendar className="h-3.5 w-3.5" style={{ color: dept.color }} />
                      {dept.events} events this year
                    </span>
                    <span
                      className="h-1.5 w-1.5 rounded-full transition-transform duration-500 group-hover:scale-150"
                      style={{ background: dept.color }}
                      aria-hidden="true"
                    />
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-8 flex justify-center">
          <p className="inline-flex max-w-2xl flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-white bg-white/85 px-5 py-3 text-center text-[0.8rem] font-medium text-slate shadow-[0_18px_40px_-30px_rgba(11,16,53,0.5)] backdrop-blur-xl">
            <Sparkles className="h-4 w-4 text-grape" />
            <span>
              Planning a department fest, tech talk or workshop?{' '}
              <span className="font-semibold text-ink">List it on CAMPUSVERSE</span> and fill the
              room.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
