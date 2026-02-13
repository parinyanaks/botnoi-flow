import express, { Application, Request, Response } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import dotenv from 'dotenv'
import taskRoutes from './routes/taskRoutes'
import authRoutes from './routes/authRoutes'
import { errorHandler, notFoundHandler } from './middleware/errorHandler'

// Load environment variables
dotenv.config()

const app: Application = express()
const PORT = process.env.PORT || 8000

// Middleware
app.use(helmet())
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true
}))
app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Health check endpoint
app.get('/health', (_req: Request, res: Response) => {
  res.json({ 
    status: 'OK', 
    message: 'Botnoi Flow API is running',
    timestamp: new Date().toISOString()
  })
})

// API routes
app.use('/api', authRoutes)
app.use('/api', taskRoutes)

// Error handling
app.use(notFoundHandler)
app.use(errorHandler)

// Start server
app.listen(PORT, () => {
  console.log(`
🚀 Botnoi Flow Backend Server is running!
📡 Port: ${PORT}
🌍 Environment: ${process.env.NODE_ENV || 'development'}
📍 Health Check: http://localhost:${PORT}/health
  `)
})

export default app