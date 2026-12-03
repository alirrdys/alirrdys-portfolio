import { motion } from 'motion/react'
import { Link, useLocation } from 'react-router'

import { site } from '../../data/site'
import { cx } from '../lib/cx'

const items = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/#work', label: 'Project' },
  { to: '/#contact', label: 'Contact' },
]

export function Nav() {
  const { pathname, hash } = useLocation()

  const isActive = (to: string) => {
    if (to === '/about') return pathname === '/about'
    if (to === '/') return pathname === '/' && hash !== '#work' && hash !== '#contact'
    return pathname === '/' && hash === to.slice(1)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="mx-auto flex max-w-[1500px] items-center gap-3">
        <Link
          to="/"
          className="hidden items-center gap-2 rounded-full border border-white/70 bg-cream/75 px-4 py-2.5 text-[14px] font-medium text-forest shadow-[0_12px_28px_-20px_rgb(47_74_58/0.9)] backdrop-blur-md transition-colors duration-300 hover:bg-cream sm:inline-flex"
        >
          <span className="round size-2 rounded-full bg-accent" aria-hidden />
          {site.name}
        </Link>

        <nav
          aria-label="Primary"
          className="clay mx-auto flex items-center gap-0.5 rounded-full p-1 sm:mx-0 sm:ml-auto sm:gap-1"
        >
          {items.map(({ to, label }) => {
            const active = isActive(to)
            return (
              <Link
                key={to}
                to={to}
                aria-current={active ? 'page' : undefined}
                className="relative isolate rounded-full px-3 py-2 text-[12.5px] font-medium sm:px-5 sm:py-2.5 sm:text-[13.5px]"
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-forest shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_10px_18px_-12px_rgb(47_74_58/0.95)]"
                    transition={{ type: 'spring', stiffness: 420, damping: 36, mass: 0.8 }}
                  />
                )}
                <span
                  className={cx(
                    'relative transition-colors duration-300',
                    active ? 'text-cream' : 'text-forest/65 hover:text-forest',
                  )}
                >
                  {label}
                </span>
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
