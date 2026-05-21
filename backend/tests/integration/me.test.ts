import { describe, it, expect, beforeEach } from 'vitest'
import { request, cleanDb } from './setup'
import { createUser } from '../helpers/factories'
import { signToken } from '../../src/lib/jwt'

beforeEach(async () => {
  await cleanDb()
})

describe('GET /api/auth/me', () => {
  it('returns user with valid token', async () => {
    const user = await createUser()
    const token = signToken({ userId: user.id })

    const res = await request
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${token}`)

    expect(res.status).toBe(200)
    expect(res.body.name).toBe('Test User')
    expect(res.body.email).toBe('test@email.com')
  })

  it('returns 401 without token', async () => {
    const res = await request.get('/api/auth/me')

    expect(res.status).toBe(401)
  })

  it('returns 401 with invalid token', async () => {
    const res = await request
      .get('/api/auth/me')
      .set('Authorization', 'Bearer invalid-token')

    expect(res.status).toBe(401)
  })
})
