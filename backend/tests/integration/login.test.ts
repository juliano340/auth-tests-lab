import { describe, it, expect, beforeEach } from 'vitest'
import { request, cleanDb } from './setup'
import { createUser } from '../helpers/factories'

beforeEach(async () => {
  await cleanDb()
})

describe('POST /api/auth/login', () => {
  it('returns 200 with token for valid credentials', async () => {
    await createUser({ email: 'alice@email.com' })

    const res = await request
      .post('/api/auth/login')
      .send({ email: 'alice@email.com', password: '123456' })

    expect(res.status).toBe(200)
    expect(res.body.token).toBeTruthy()
    expect(res.body.user.email).toBe('alice@email.com')
  })

  it('returns 401 for wrong password', async () => {
    await createUser({ email: 'alice@email.com' })

    const res = await request
      .post('/api/auth/login')
      .send({ email: 'alice@email.com', password: 'wrong' })

    expect(res.status).toBe(401)
    expect(res.body.message).toBe('Invalid email or password')
  })

  it('returns 401 for non-existent email', async () => {
    const res = await request
      .post('/api/auth/login')
      .send({ email: 'unknown@email.com', password: '123456' })

    expect(res.status).toBe(401)
    expect(res.body.message).toBe('Invalid email or password')
  })
})
