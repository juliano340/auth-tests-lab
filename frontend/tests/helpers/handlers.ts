import { http, HttpResponse } from 'msw'

const BASE = 'http://localhost:3001/api'

export const handlers = [
  http.post(`${BASE}/auth/register`, async ({ request }) => {
    const body = (await request.json()) as { email?: string }

    if (body.email === 'existing@email.com') {
      return HttpResponse.json({ message: 'Email already in use' }, { status: 409 })
    }

    return HttpResponse.json({
      token: 'fake-token',
      user: { id: 1, name: 'Alice', email: body.email, createdAt: new Date().toISOString() },
    }, { status: 201 })
  }),

  http.post(`${BASE}/auth/login`, async ({ request }) => {
    const body = (await request.json()) as { email?: string; password?: string }

    if (body.email === 'unknown@email.com' || body.password === 'wrong') {
      return HttpResponse.json({ message: 'Invalid email or password' }, { status: 401 })
    }

    return HttpResponse.json({
      token: 'fake-token',
      user: { id: 1, name: 'Alice', email: body.email, createdAt: new Date().toISOString() },
    })
  }),

  http.get(`${BASE}/auth/me`, async ({ request }) => {
    const auth = request.headers.get('Authorization')

    if (!auth || !auth.startsWith('Bearer ')) {
      return HttpResponse.json({ message: 'Missing or invalid token' }, { status: 401 })
    }

    return HttpResponse.json({
      id: 1, name: 'Alice', email: 'alice@email.com', createdAt: new Date().toISOString(),
    })
  }),
]
