import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { ArrowUpRight, LogOut, RefreshCw } from 'lucide-react'

type Message = { id: number; name: string; email: string; message: string; created_at: string }

const field = 'h-14 w-full rounded-[16px] border border-line-strong bg-white/70 px-5 text-[15px] text-forest placeholder:text-muted focus:border-forest focus:outline-none'

function formatDate(value: string) {
  const date = new Date(value.includes('T') ? value : `${value.replace(' ', 'T')}Z`)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

export function Admin() {
  const [state, setState] = useState<'loading' | 'locked' | 'open'>('loading')
  const [passcode, setPasscode] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const load = useCallback(async () => {
    setBusy(true)
    try {
      const response = await fetch('/api/admin/messages', { cache: 'no-store' })
      const body = (await response.json().catch(() => ({}))) as { messages?: Message[]; error?: string }
      if (response.status === 401) {
        setState('locked')
        setError('')
        return
      }
      if (!response.ok) {
        setState('locked')
        setError(body.error ?? 'Could not load messages.')
        return
      }
      setMessages(body.messages ?? [])
      setState('open')
      setError('')
    } catch {
      setState('locked')
      setError('Could not reach the server.')
    } finally {
      setBusy(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  async function login(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ passcode }),
      })
      const body = (await response.json().catch(() => ({}))) as { error?: string }
      if (!response.ok) {
        setError(body.error ?? 'Could not sign in.')
        return
      }
      setPasscode('')
      await load()
    } catch {
      setError('Could not reach the server.')
    } finally {
      setBusy(false)
    }
  }

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' }).catch(() => undefined)
    setMessages([])
    setState('locked')
    setError('')
  }

  return (
    <article className="mx-auto max-w-[900px] px-5 pt-32 pb-10 sm:px-8 sm:pt-40">
      <p className="text-[11.5px] uppercase tracking-[0.18em] text-muted">Inbox</p>
      <h1 className="mt-3 font-display text-[44px] leading-[1.05] sm:text-[64px]">Messages</h1>
      <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted">
        Everything sent through the contact form lands here, newest first.
      </p>

      {state === 'locked' && (
        <form onSubmit={login} className="mt-10 flex max-w-md flex-col gap-3">
          <input
            required
            type="password"
            autoComplete="current-password"
            placeholder="Passcode"
            className={field}
            value={passcode}
            onChange={(event) => setPasscode(event.target.value)}
          />
          <button type="submit" disabled={busy} className="h-14 rounded-full bg-forest text-[15px] font-medium text-cream transition-colors hover:bg-forest/90 disabled:opacity-50">
            {busy ? 'Checking…' : 'Open inbox'}
          </button>
          {error && <p className="text-[13.5px] leading-relaxed text-accent">{error}</p>}
        </form>
      )}

      {state === 'loading' && <p className="mt-10 text-[15px] text-muted">Loading…</p>}

      {state === 'open' && (
        <div className="mt-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[13.5px] text-muted">
              {messages.length} {messages.length === 1 ? 'message' : 'messages'}
            </span>
            <button
              type="button"
              onClick={() => void load()}
              disabled={busy}
              className="ml-auto inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-[14px] text-forest transition-colors hover:border-forest disabled:opacity-50"
            >
              <RefreshCw className={`size-4 ${busy ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-[14px] text-forest transition-colors hover:border-forest"
            >
              <LogOut className="size-4" />
              Lock
            </button>
          </div>

          {error && <p className="mt-4 text-[13.5px] text-accent">{error}</p>}

          {messages.length === 0 ? (
            <p className="mt-8 rounded-[24px] border border-line bg-white/50 p-8 text-[15px] text-muted">
              No messages yet. Anything sent through the form on the home page shows up here.
            </p>
          ) : (
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {messages.map((message) => (
                <li key={message.id} className="py-6">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="text-[16px] font-medium text-forest">{message.name}</span>
                    <a
                      href={`mailto:${message.email}`}
                      className="inline-flex items-center gap-1 text-[14px] text-muted transition-colors hover:text-forest"
                    >
                      {message.email}
                      <ArrowUpRight className="size-3.5" />
                    </a>
                    <span className="ml-auto text-[13px] tabular-nums text-faint">{formatDate(message.created_at)}</span>
                  </div>
                  <p className="mt-3 whitespace-pre-wrap text-[15.5px] leading-relaxed text-forest/85">{message.message}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </article>
  )
}
