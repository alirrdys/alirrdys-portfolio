import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import { projects, realWork, services, site } from '../../data/site'
import { Lines, Magnetic, Reveal } from '../components/motion'
import { WorkCard } from '../components/WorkCard'
import { cx } from '../lib/cx'
import { AboutContent } from './About'

const ease = [0.22, 1, 0.36, 1] as const

export function Home() {
  return (
    <>
      <Hero />
      <Numbers />
      <Marquee />

      {/* About */}
      <section id="about" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 pt-32 sm:px-8 sm:pt-44">
        <AboutContent heading="h2" />
      </section>

      {/* Work */}
      <section id="work" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="flex items-end justify-between gap-6">
          <Lines as="h2" className="font-display text-[44px] sm:text-[64px]" lines={['Selected work']} />
          <Reveal className="hidden shrink-0 pb-2 text-[14px] text-muted sm:block">{projects.length} projects, 2024 to now</Reveal>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:gap-x-8 lg:gap-y-20">
          {projects.map((p, i) => (
            <WorkCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <Lines as="h2" className="font-display text-[40px] sm:text-[56px]" lines={['What I do']} />
            <Reveal delay={0.1} className="mt-4 max-w-xs text-[15px] text-muted">
              Three things, done properly. Most projects are two of them.
            </Reveal>
          </div>
          <Services />
        </div>
      </section>

      {/* Real work */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <RealWork />
      </section>
    </>
  )
}

function Hero() {
  const words = site.name.split(' ')
  return (
    <section className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="relative mx-auto max-w-[1500px] overflow-hidden rounded-[26px] bg-forest px-5 pb-10 pt-24 text-cream sm:rounded-[38px] sm:px-10 sm:pb-14 sm:pt-32 lg:px-14 lg:pb-16 lg:pt-36">
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.1]" aria-hidden />
        <div aria-hidden className="round pointer-events-none absolute -right-28 -top-32 size-[460px] rounded-full bg-[radial-gradient(closest-side,rgb(239_116_87/0.5),transparent)] blur-2xl" />
        <div aria-hidden className="round pointer-events-none absolute -bottom-40 left-1/4 size-[380px] rounded-full bg-[radial-gradient(closest-side,rgb(245_237_224/0.16),transparent)] blur-2xl" />

        <div className="relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="flex flex-wrap items-center gap-2.5 text-[11.5px] uppercase tracking-[0.18em] text-cream/60"
            >
              <span className="round size-1.5 rounded-full bg-accent" aria-hidden />
              {site.role}
            </motion.p>

            <h1 className="mt-6 font-display text-[clamp(58px,13vw,168px)]">
              {words.map((word, i) => (
                <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                  <motion.span
                    className={cx('block', words.length > 1 && i === words.length - 1 && 'text-accent')}
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.1, delay: 0.25 + i * 0.12, ease }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.7, ease }}
              className="mt-8 max-w-md text-pretty text-[16px] leading-relaxed text-cream/70 sm:text-[18px]"
            >
              {site.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.85, ease }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Link
                to="/#work"
                className="inline-flex h-[52px] items-center gap-2 rounded-full bg-cream px-6 text-[15px] font-medium text-forest transition-colors hover:bg-white"
              >
                View selected work
                <ArrowUpRight className="size-4" />
              </Link>
              <Link
                to="/#contact"
                className="inline-flex h-[52px] items-center rounded-full border border-cream/25 px-6 text-[15px] text-cream/80 transition-colors hover:border-cream/60 hover:text-cream"
              >
                Get in touch
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease }}
            className="relative mx-auto flex w-full max-w-[300px] flex-col items-center sm:max-w-[360px] lg:mx-0 lg:ml-auto lg:max-w-[420px]"
          >
            <div className="round aspect-square w-full overflow-hidden rounded-full border border-cream/15 bg-cream/10">
              <img src="/images/portrait.jpg" alt={site.name} className="size-full object-cover" />
            </div>

            <a
              href={`mailto:${site.email}`}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-[14px] font-medium text-white shadow-[0_18px_34px_-18px_rgb(47_74_58/0.9)] transition-transform hover:-translate-y-0.5"
            >
              Connect with me
              <ArrowUpRight className="size-4 shrink-0" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// The wide cream strip under the hero: skills, no counters.
function Numbers() {
  const skills = [
    ['Networking', 'MikroTik · Debian server · Routing'],
    ['Video editing', 'Premiere Pro · After Effects · Sound'],
    ['Design', 'Websites · Posters · Graphic design'],
  ]
  return (
    <div className="mx-auto mt-4 grid max-w-[1500px] divide-y divide-line border-y border-line sm:mt-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
      {skills.map(([label, value], i) => (
        <Reveal key={label} delay={i * 0.08} className="flex flex-col gap-2 px-5 py-6 sm:px-8 sm:py-7">
          <span className="text-[12px] uppercase tracking-[0.16em] text-muted">{label}</span>
          <span className="font-display text-[19px] leading-tight text-forest sm:text-[22px]">{value}</span>
        </Reveal>
      ))}
    </div>
  )
}

function Marquee() {
  return (
    <div className="overflow-hidden py-7 sm:py-9" aria-hidden>
      <ul className="font-display flex w-max animate-marquee items-center gap-8 whitespace-nowrap text-[30px] text-forest sm:gap-12 sm:text-[44px]">
        {[...site.marquee, ...site.marquee].map((item, i) => (
          <li key={i} className="flex items-center gap-8 text-forest/75 sm:gap-12">
            {item}
            <span className="round size-2.5 shrink-0 rotate-45 bg-accent sm:size-3.5" />
          </li>
        ))}
      </ul>
    </div>
  )
}

function Services() {
  const [open, setOpen] = useState(0)
  return (
    <ul className="border-t border-line">
      {services.map((s, i) => {
        const isOpen = open === i
        return (
          <li key={s.title} className="border-b border-line">
            <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)} className="group flex w-full items-center gap-6 py-7 text-left">
              <span className="w-10 shrink-0 text-[14px] tabular-nums text-faint">0{i + 1}</span>
              <span className={cx('font-display flex-1 text-[32px] transition-colors sm:text-[44px]', isOpen ? 'text-forest' : 'text-forest/55 group-hover:text-forest')}>{s.title}</span>
              <span className={cx('round grid size-10 shrink-0 place-items-center rounded-full border transition-colors duration-300', isOpen ? 'border-accent bg-accent text-white' : 'border-line-strong text-forest')}>
                <Plus className={cx('size-4 transition-transform duration-500', isOpen && 'rotate-45')} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                  <p className="max-w-xl pb-8 pl-16 text-pretty text-[16px] leading-relaxed text-muted">{s.body}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}

function RealWork() {
  const [index, setIndex] = useState(0)
  const item = realWork[index]
  return (
    <div className="rounded-[32px] bg-forest px-6 py-10 text-cream sm:px-10 sm:py-12 lg:px-14 lg:py-14">
      <AnimatePresence mode="wait">
        <motion.article
          key={item.title}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4, ease }}
          className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14"
        >
          <div className="overflow-hidden rounded-[24px] bg-cream/10">
            <img src={item.image} alt={item.alt} className="aspect-[4/3] w-full object-cover" />
          </div>
          <div>
            <p className="text-[11.5px] uppercase tracking-[0.18em] text-cream/50">Real work</p>
            <h3 className="mt-4 font-display text-balance text-[32px] leading-[1.05] sm:text-[42px]">{item.title}</h3>
            <p className="mt-4 max-w-md text-pretty text-[16px] leading-relaxed text-cream/70">{item.detail}</p>
            <a
              href={item.href}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-8 inline-flex h-[52px] items-center gap-2 rounded-full bg-cream px-6 text-[15px] font-medium text-forest transition-colors hover:bg-white"
            >
              Explore my work
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </motion.article>
      </AnimatePresence>

      <div className="mt-10 flex items-center gap-2">
        {realWork.map((work, i) => (
          <button
            key={work.title}
            type="button"
            aria-label={`Real work ${i + 1}`}
            onClick={() => setIndex(i)}
            className={cx('h-1.5 rounded-[3px] transition-all duration-500', i === index ? 'w-10 bg-accent' : 'w-4 bg-cream/25 hover:bg-cream/45')}
          />
        ))}
        <Magnetic className="ml-auto">
          <button
            type="button"
            onClick={() => setIndex((index + 1) % realWork.length)}
            className="round grid size-12 place-items-center rounded-full border border-cream/20 transition-colors hover:bg-cream hover:text-forest"
            aria-label="Next"
          >
            <ArrowUpRight className="size-4 rotate-45" />
          </button>
        </Magnetic>
      </div>
    </div>
  )
}
