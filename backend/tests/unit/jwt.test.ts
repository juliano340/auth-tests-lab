import { describe, it, expect } from 'vitest'
import { signToken, verifyToken } from '../../src/lib/jwt'

describe('jwt', () => {
  it('signs and verifies a valid token', () => {
    const token = signToken({ userId: 7 })
    const payload = verifyToken(token)

    expect(payload.userId).toBe(7)
  })

  it('throws on invalid token', () => {
    expect(() => verifyToken('invalid-token')).toThrow()
  })
})
