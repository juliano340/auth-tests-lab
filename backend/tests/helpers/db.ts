import { prisma } from '../../src/lib/prisma'

async function cleanDb(): Promise<void> {
  await prisma.user.deleteMany()
}

export { prisma, cleanDb }
