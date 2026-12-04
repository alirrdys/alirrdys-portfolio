import { ArrowUpRight } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { site } from '../../data/site'
import { Lines, Magnetic, Reveal } from './motion'

/* Brand marks drawn inline so the contact row shows just the app logos. */
const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/alirrdys',
    path: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/6289519653946',
    path: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z',
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/alirrdys',
    path: 'M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405a1.441 1.441 0 01-2.88 0 1.44 1.44 0 012.88 0z',
  },
]

/* Hands the filled-in message to the visitor's own mail app, so pressing
   send there delivers it straight to the inbox below. */
function mailtoLink(form: { name: string; email: string; message: string }) {
  const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
  const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
  return `mailto:${site.email}?subject=${subject}&body=${body}`
}

export function Footer() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')

  function submit(e: FormEvent) {
    e.preventDefault()
    setState('sending')
    // Opening the mail app has to happen inside the click handler; a browser
    // can block it if we wait for a network round trip first.
    window.location.href = mailtoLink(form)
    // A copy goes to D1 too, so a visitor without a mail app is not lost.
    void fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(form) }).catch(() => undefined)
    setState('done')
  }

  const field = 'h-14 w-full rounded-[16px] border border-cream/25 bg-cream/5 px-5 text-[15px] text-cream placeholder:text-cream/40 transition-colors focus:border-cream/70 focus:outline-none'

  return (
    <footer id="contact" className="scroll-mt-24 px-3 pb-8 pt-24 sm:px-4 sm:pb-12 sm:pt-32">
      <div className="relative mx-auto max-w-[1500px] overflow-hidden rounded-[26px] bg-forest px-6 py-14 text-cream sm:rounded-[38px] sm:px-12 sm:py-20">
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.08]" aria-hidden />
        <div aria-hidden className="round pointer-events-none absolute -bottom-40 -right-24 size-[420px] rounded-full bg-[radial-gradient(closest-side,rgb(239_116_87/0.4),transparent)] blur-2xl" />

        <div className="relative grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <div>
            <Lines as="h2" className="font-display text-[clamp(46px,8vw,118px)]" lines={['Let’s make', <>something <span className="text-accent">good</span></>]} />
            <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Magnetic>
                <a href={`mailto:${site.email}`} className="inline-flex h-14 items-center gap-2 rounded-full bg-cream px-7 text-[15px] font-medium text-forest transition-colors hover:bg-white">
                  {site.email}
                  <ArrowUpRight className="size-4" />
                </a>
              </Magnetic>
              <p className="text-[14px] text-cream/60">
                {site.available ? 'Taking on projects for next quarter' : 'Fully booked at the moment'}
              </p>
            </Reveal>

            <Reveal delay={0.28} className="mt-10 flex items-center gap-2.5">
              {socials.map(({ label, href, path }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  title={label}
                  className="round grid size-12 place-items-center rounded-full border border-cream/25 text-cream/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-cream hover:bg-cream hover:text-forest"
                >
                  <svg viewBox="0 0 24 24" aria-hidden className="size-[19px] fill-current">
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            {state === 'done' ? (
              <div className="flex h-full min-h-[320px] flex-col justify-center rounded-[24px] border border-cream/20 p-8">
                <p className="font-display text-[36px]">Almost there</p>
                <p className="mt-2 text-[15px] text-cream/60">
                  Your message is written and waiting in your email app — press send there and it lands in {site.email}.
                </p>
                <a href={mailtoLink(form)} className="mt-6 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-cream px-6 text-[14px] font-medium text-forest transition-colors hover:bg-white">
                  Open email app again
                  <ArrowUpRight className="size-4" />
                </a>
                <p className="mt-4 text-[13px] text-cream/40">
                  No email app opened? Write to {site.email} directly — a copy of your message is also saved here.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-3">
                <p className="text-[13px] text-cream/50">Tell me what you are working on and how I can reach you.</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input required maxLength={80} placeholder="Your name" className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  <input required type="email" maxLength={160} placeholder="Email" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <textarea
                  required
                  maxLength={2000}
                  placeholder="A few words about the project"
                  className={`${field} h-auto min-h-[140px] resize-none py-4`}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
                <button type="submit" disabled={state === 'sending'} className="h-14 rounded-full bg-accent text-[15px] font-medium text-white transition-colors hover:bg-[#e2664a] disabled:opacity-50">
                  Send
                </button>
              </form>
            )}
          </Reveal>
        </div>

        <div className="relative mt-20 flex flex-col gap-2 border-t border-cream/15 pt-8 text-[14px] text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>{site.role}</p>
          <p>© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  )
}
