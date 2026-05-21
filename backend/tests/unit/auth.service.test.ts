import { describe, it, expect, beforeEach } from 'vitest'
import { AuthService } from '../../src/services/auth.service'
import { prisma, cleanDb } from '../helpers/db'
import { buildUserInput, createUser } from '../helpers/factories'

const service = new AuthService()

beforeEach(async () => {
  await cleanDb()
})

describe('AuthService.register', () => {
  it('creates a user and returns token + user', async () => {
    const input = buildUserInput()
    const result = await service.register(input)

    expect(result.token).toBeTruthy()
    expect(result.user.name).toBe('Test User')
    expect(result.user.email).toBe('test@email.com')
    expect(result.user.id).toBeGreaterThan(0)
  })

  it('throws when email is already in use', async () => {
    await createUser()
    const input = buildUserInput()

    await expect(service.register(input)).rejects.toThrow('Email already in use')
  })
})

describe('AuthService.login', () => {
  it('returns token + user with valid credentials', async () => {
    await createUser()
    const result = await service.login({ email: 'test@email.com', password: '123456' })

    expect(result.token).toBeTruthy()
    expect(result.user.email).toBe('test@email.com')
  })

  it('throws when email does not exist', async () => {
    await expect(
      service.login({ email: 'unknown@email.com', password: '123456' })
    ).rejects.toThrow('Invalid email or password')
  })

  it('throws when password is wrong', async () => {
    await createUser()

    await expect(
      service.login({ email: 'test@email.com', password: 'wrong' })
    ).rejects.toThrow('Invalid email or password')
  })
})

describe('AuthService.getMe', () => {
  it('returns user when userId exists', async () => {
    const user = await createUser()
    const result = await service.getMe(user.id)

    expect(result.name).toBe('Test User')
    expect(result.email).toBe('test@email.com')
  })

  it('throws when userId does not exist', async () => {
    await expect(service.getMe(99999)).rejects.toThrow('User not found')
  })
})
