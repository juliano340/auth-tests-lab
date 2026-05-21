import jwt from 'jsonwebtoken'

const SECRET = process.env.JWT_SECRET ?? 'fallback-secret'

export function signToken(payload: { userId: number }): string {
  return jwt.sign(payload, SECRET, { expiresIn: '7d' })
}

export function verifyToken(token: string): { userId: number } {
  return jwt.verify(token, SECRET) as { userId: number }
}
