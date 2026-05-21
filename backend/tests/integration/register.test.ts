import { describe, it, expect, beforeEach } from 'vitest'
import { request, cleanDb } from './setup'
import { createUser } from '../helpers/factories'

beforeEach(async () => {
  await cleanDb()
})

describe('POST /api/auth/register', () => {
  it('returns 201 with token and user', async () => {
    const res = await request
      .post('/api/auth/register')
      .send({ name: 'Alice', email: 'alice@email.com', password: '123456' })

    expect(res.status).toBe(201)
    expect(res.body.token).toBeTruthy()
    expect(res.body.user.name).toBe('Alice')
    expect(res.body.user.email).toBe('alice@email.com')
  })

  it('returns 409 when email already exists', async () => {
    await createUser({ email: 'alice@email.com' })

    const res = await request
      .post('/api/auth/register')
      .send({ name: 'Alice', email: 'alice@email.com', password: '123456' })

    expect(res.status).toBe(409)
    expect(res.body.message).toBe('Email already in use')
  })

  it('returns 400 for invalid email', async () => {
    const res = await request
      .post('/api/auth/register')
      .send({ name: 'Alice', email: 'not-an-email', password: '123456' })

    expect(res.status).toBe(400)
    expect(res.body.message).toBe('Invalid email')
  })

  it('returns 400 for short password', async () => {
    const res = await request
      .post('/api/auth/register')
      .send({ name: 'Alice', email: 'alice@email.com', password: '123' })

    expect(res.status).toBe(400)
    expect(res.body.message).toBe('Password must have at least 6 characters')
  })
})
