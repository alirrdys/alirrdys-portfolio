import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'
import type { Context } from 'hono'
import { deleteCookie, getCookie, setCookie } from 'hono/cookie'

type Env = {
  ASSETS: Fetcher
  DB: D1Database
  // Set in Sites → Secrets. Without it the admin page stays locked.
  ADMIN_PASSCODE?: string
}

type Message = { id: number; name: string; email: string; message: string; created_at: string }

const app = new Hono<{ Bindings: Env }>()

const cookieName = 'admin_session'
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// The table is created on first use so a fresh database only works after a deploy.
let schema: Promise<void> | null = null
function ensureSchema(db: D1Database) {
  if (!schema) {
    schema = db
      .prepare(
        `CREATE TABLE IF NOT EXISTS messages (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          message TEXT NOT NULL,
          created_at TEXT NOT NULL DEFAULT (datetime('now'))
        )`,
      )
      .run()
      .then(() => undefined)
      .catch((error) => {
        schema = null
        throw error
      })
  }
  return schema
}

function sameOrigin(c: Context) {
  const origin = c.req.header('origin')
  if (!origin) return true
  try {
    return new URL(origin).host === new URL(c.req.url).host
  } catch {
    return false
  }
}

async function sessionToken(passcode: string) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(passcode), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode('admin-session-v1'))
  return [...new Uint8Array(signature)].map((byte) => byte.toString(16).padStart(2, '0')).join('')
}

function equals(a: string, b: string) {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

async function isAdmin(passcode: string | undefined, token: string | undefined) {
  if (!passcode || !token) return false
  return equals(token, await sessionToken(passcode))
}

app.use('/api/*', bodyLimit({ maxSize: 16 * 1024, onError: (c) => c.json({ error: 'Request is too large.' }, 413) }))

app.get('/api/health', (c) => c.json({ ok: true }))

// The contact form writes to D1; the owner reads it on /admin.
app.post('/api/contact', async (c) => {
  if (!sameOrigin(c)) return c.json({ error: 'Cross-origin request refused.' }, 403)
  const body = await c.req.json<{ name?: unknown; email?: unknown; message?: unknown }>().catch(() => null)
  const name = typeof body?.name === 'string' ? body.name.trim() : ''
  const email = typeof body?.email === 'string' ? body.email.trim() : ''
  const message = typeof body?.message === 'string' ? body.message.trim() : ''
  if (!name || name.length > 80) return c.json({ error: 'Tell me your name.' }, 400)
  if (!emailPattern.test(email) || email.length > 160) return c.json({ error: 'Enter a valid email address.' }, 400)
  if (!message || message.length > 2000) return c.json({ error: 'Write a few words about the project.' }, 400)

  try {
    await ensureSchema(c.env.DB)
    await c.env.DB.prepare('INSERT INTO messages (name, email, message) VALUES (?, ?, ?)').bind(name, email, message).run()
  } catch {
    return c.json({ error: 'Could not save your message. Try again in a moment.' }, 500)
  }

  return c.json({ ok: true })
})

app.post('/api/admin/login', async (c) => {
  if (!sameOrigin(c)) return c.json({ error: 'Cross-origin request refused.' }, 403)
  if (!c.env.ADMIN_PASSCODE) return c.json({ error: 'Admin access is not configured yet. Add the ADMIN_PASSCODE secret in Sites → Secrets.' }, 503)
  const body = await c.req.json<{ passcode?: unknown }>().catch(() => null)
  const passcode = typeof body?.passcode === 'string' ? body.passcode : ''
  if (!passcode || !equals(passcode, c.env.ADMIN_PASSCODE)) return c.json({ error: 'Wrong passcode.' }, 401)
  setCookie(c, cookieName, await sessionToken(c.env.ADMIN_PASSCODE), {
    httpOnly: true,
    sameSite: 'Strict',
    secure: c.req.url.startsWith('https://'),
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  })
  return c.json({ ok: true })
})

app.post('/api/admin/logout', (c) => {
  deleteCookie(c, cookieName, { path: '/' })
  return c.json({ ok: true })
})

app.get('/api/admin/session', async (c) => {
  c.header('Cache-Control', 'no-store')
  return c.json({ authenticated: await isAdmin(c.env.ADMIN_PASSCODE, getCookie(c, cookieName)) })
})

app.get('/api/admin/messages', async (c) => {
  c.header('Cache-Control', 'no-store')
  if (!c.env.ADMIN_PASSCODE) return c.json({ error: 'Admin access is not configured yet. Add the ADMIN_PASSCODE secret in Sites → Secrets.' }, 503)
  if (!(await isAdmin(c.env.ADMIN_PASSCODE, getCookie(c, cookieName)))) return c.json({ error: 'Enter the passcode to read messages.' }, 401)
  try {
    await ensureSchema(c.env.DB)
    const { results } = await c.env.DB.prepare('SELECT id, name, email, message, created_at FROM messages ORDER BY id DESC LIMIT 200').all<Message>()
    return c.json({ messages: results ?? [] })
  } catch {
    return c.json({ error: 'Could not load messages.' }, 500)
  }
})

app.all('/api/*', (c) => c.json({ error: 'Not found.' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
