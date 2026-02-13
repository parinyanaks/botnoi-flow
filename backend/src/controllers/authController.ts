import { Request, Response } from 'express'
import { User, UserRole } from '../models/User'

// In-memory user database (replace with real database later)
let users: User[] = [
  {
    id: 1,
    email: 'admin@botnoigroup.com',
    name: 'Admin User',
    password: 'password123',
    role: 'member',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 2,
    email: 'guest@example.com',
    name: 'Guest User',
    password: 'password123',
    role: 'guest',
    createdAt: new Date(),
    updatedAt: new Date()
  }
]

let nextUserId = 3

// Simple JWT mock (in production, use real JWT library)
const generateToken = (userId: number): string => {
  return Buffer.from(JSON.stringify({ userId, iat: Date.now() })).toString('base64')
}

export class AuthController {
  // POST /api/auth/register
  static register = (req: Request, res: Response): void => {
    const { email, name, password } = req.body

    // Validation
    if (!email || !name || !password) {
      res.status(400).json({ message: 'Email, name, and password are required' })
      return
    }

    // Check if email already exists
    if (users.some(u => u.email === email)) {
      res.status(400).json({ message: 'Email already exists' })
      return
    }

    // Determine role based on email domain
    const role: UserRole = email.endsWith('@botnoigroup.com') ? 'member' : 'guest'

    const newUser: User = {
      id: nextUserId++,
      email,
      name,
      password, // In production, hash the password
      role,
      createdAt: new Date(),
      updatedAt: new Date()
    }

    users.push(newUser)

    const token = generateToken(newUser.id)
    const { password: _, ...userWithoutPassword } = newUser

    res.status(201).json({
      user: userWithoutPassword,
      token
    })
  }

  // POST /api/auth/login
  static login = (req: Request, res: Response): void => {
    const { email, password } = req.body

    // Validation
    if (!email || !password) {
      res.status(400).json({ message: 'Email and password are required' })
      return
    }

    const user = users.find(u => u.email === email)

    if (!user || user.password !== password) {
      res.status(401).json({ message: 'Invalid email or password' })
      return
    }

    const token = generateToken(user.id)
    const { password: _, ...userWithoutPassword } = user

    res.json({
      user: userWithoutPassword,
      token
    })
  }

  // POST /api/auth/validate-token
  static validateToken = (req: Request, res: Response): void => {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      res.status(401).json({ message: 'No token provided' })
      return
    }

    try {
      const decoded = JSON.parse(Buffer.from(token, 'base64').toString())
      const user = users.find(u => u.id === decoded.userId)

      if (!user) {
        res.status(401).json({ message: 'User not found' })
        return
      }

      const { password: _, ...userWithoutPassword } = user
      res.json(userWithoutPassword)
    } catch (error) {
      res.status(401).json({ message: 'Invalid token' })
    }
  }

  // GET /api/auth/me
  static getMe = (req: Request, res: Response): void => {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      res.status(401).json({ message: 'No token provided' })
      return
    }

    try {
      const decoded = JSON.parse(Buffer.from(token, 'base64').toString())
      const user = users.find(u => u.id === decoded.userId)

      if (!user) {
        res.status(401).json({ message: 'User not found' })
        return
      }

      const { password: _, ...userWithoutPassword } = user
      res.json(userWithoutPassword)
    } catch (error) {
      res.status(401).json({ message: 'Invalid token' })
    }
  }

  // POST /api/auth/logout
  static logout = (_req: Request, res: Response): void => {
    // In production with real JWT, the client would handle this
    res.json({ message: 'Logged out successfully' })
  }
}
