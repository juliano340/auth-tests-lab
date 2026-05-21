import { Router } from 'express'
import { AuthService } from '../services/auth.service'
import { registerSchema, loginSchema } from '../schemas/auth.schema'
import { authMiddleware, type AuthRequest } from '../middleware/auth.middleware'

const router = Router()
const authService = new AuthService()

router.post('/register', async (req, res) => {
  const parsed = registerSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ message: parsed.error.errors[0].message })
    return
  }

  try {
    const result = await authService.register(parsed.data)
    res.status(201).json(result)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Internal error'
    const status = message === 'Email already in use' ? 409 : 400
    res.status(status).json({ message })
  }
})

router.post('/login', async (req, res) => {
  const parsed = loginSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ message: parsed.error.errors[0].message })
    return
  }

  try {
    const result = await authService.login(parsed.data)
    res.status(200).json(result)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Internal error'
    res.status(401).json({ message })
  }
})

router.get('/me', authMiddleware, async (req, res) => {
  const { userId } = req as AuthRequest

  try {
    const user = await authService.getMe(userId!)
    res.status(200).json(user)
  } catch {
    res.status(404).json({ message: 'User not found' })
  }
})

export { router as authRouter }
