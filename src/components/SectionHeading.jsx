import Reveal from './Reveal.jsx'

/*
 * SectionHeading — consistent eyebrow + display title + description block
 * used across the light and dark sections.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  align = 'left',
  className = '',
}) {
  const centered = align === 'center'
  return (
    <Reveal
      className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}
    >
      <span className={`eyebrow ${dark ? 'eyebrow-dark' : 'eyebrow-light'}`}>
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            dark ? 'bg-lime' : 'bg-gradient-to-r from-elec to-neon'
          }`}
        />
        {eyebrow}
      </span>
      <h2
        className={`mt-5 font-display text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.04em] ${
          dark ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-[1rem] leading-[1.75] sm:text-[1.06rem] ${
            dark ? 'text-white/62' : 'text-slate'
          } ${centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}
