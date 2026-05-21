import bcrypt from 'bcrypt'
import { prisma } from './db'

export function buildUserInput(overrides?: Partial<{
  name: string
  email: string
  password: string
}>) {
  return {
    name: 'Test User',
    email: 'test@email.com',
    password: '123456',
    ...overrides,
  }
}

export async function createUser(overrides?: Partial<{
  name: string
  email: string
  passwordHash: string
}>) {
  const hash = await bcrypt.hash('123456', 1)

  return prisma.user.create({
    data: {
      name: 'Test User',
      email: 'test@email.com',
      passwordHash: hash,
      ...overrides,
    },
  })
}
