import { experience, site } from '../../data/site'
import { Lines, Parallax, Reveal } from '../components/motion'

// Shared so the home page can show the full story without a click.
export function AboutContent({ heading = 'h1' }: { heading?: 'h1' | 'h2' }) {
  return (
    <>
      <Lines
        as={heading}
        className="font-display text-balance text-[clamp(44px,7.5vw,112px)]"
        lines={['Student, editor,', 'creative developer']}
      />
      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
        <Reveal>
          <Parallax src="/images/portrait.jpg" alt={site.name} className="aspect-[3/4] rounded-image" strength={6} />
        </Reveal>
        <div>
          <Reveal className="text-pretty text-[19px] leading-relaxed sm:text-[22px]">
            <p>
              I started with networks, picked up a camera and an editing timeline, then ended up writing code. Different tools, same job: deciding what matters and making it clear.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 flex flex-col gap-5 text-[17px] leading-relaxed text-muted">
            <p>
              I am studying computer networking, editing video for people who need a story told quickly, and building small sites and interfaces on the side. The common thread is projects where the system and the story are not separate things.
            </p>
            <p>
              I like short feedback loops, real content, and shipping before it feels perfect. When I am not working I am probably re-watching a cut, reading about routing, or tweaking a layout that was already fine.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-16">
            <h2 className="text-[14px] text-muted">Experience</h2>
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {experience.map((e) => (
                <li key={e.title} className="grid gap-1 py-5 sm:grid-cols-[160px_1fr]">
                  <span className="text-[14px] tabular-nums text-faint">{e.period}</span>
                  <span>
                    <span className="block text-[16px] font-medium">{e.title}</span>
                    <span className="block text-[14.5px] text-muted">{e.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </>
  )
}

export function About() {
  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <AboutContent />
    </article>
  )
}
