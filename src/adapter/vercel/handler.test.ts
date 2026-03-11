import { Hono } from '../../hono'
import { handle } from './handler'

describe('Adapter for Next.js', () => {
  it('Should return 200 response', async () => {
    const app = new Hono()
    app.get('/api/author/:name', async (c) => {
      const name = c.req.param('name')
      return c.json({
        path: '/api/author/:name',
        name,
      })
    })
    const handler = handle(app)
    const req = new Request('http://localhost/api/author/hono')
    const res = await handler(req)
    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({
      path: '/api/author/:name',
      name: 'hono',
    })
  })

  it('Should not use `route()` if path argument is not passed', async () => {
    const app = new Hono().basePath('/api')

    app.onError((e) => {
      throw e
    })
    app.get('/error', () => {
      throw new Error('Custom Error')
    })

    const handler = handle(app)
    const req = new Request('http://localhost/api/error')
    expect(() => handler(req)).toThrowError('Custom Error')
  })

  it('Should return 200 with basePath and catch-all route pattern', async () => {
    const app = new Hono().basePath('/api')
    app.get('/hello', (c) => c.json({ ok: true }))
    const handler = handle(app)
    const req = new Request('http://localhost/api/hello')
    const res = await handler(req)
    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ ok: true })
  })

  it('Should accept Next.js 14 style sync params as second argument', async () => {
    const app = new Hono().basePath('/api')
    app.get('/hello', (c) => c.json({ ok: true }))
    const handler = handle(app)
    const req = new Request('http://localhost/api/hello')
    const res = await handler(req, { params: { route: ['hello'] } })
    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ ok: true })
  })

  it('Should accept Next.js 15 style async params as second argument', async () => {
    const app = new Hono().basePath('/api')
    app.get('/hello', (c) => c.json({ ok: true }))
    const handler = handle(app)
    const req = new Request('http://localhost/api/hello')
    const res = await handler(req, { params: Promise.resolve({ route: ['hello'] }) })
    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ ok: true })
  })

  it('Should handle POST requests correctly', async () => {
    const app = new Hono().basePath('/api')
    app.post('/submit', (c) => c.json({ submitted: true }))
    const handler = handle(app)
    const req = new Request('http://localhost/api/submit', { method: 'POST' })
    const res = await handler(req)
    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ submitted: true })
  })
})
