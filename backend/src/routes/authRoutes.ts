import { Router } from 'express'
import { AuthController } from '../controllers/authController'

const router = Router()

// Auth routes
router.post('/auth/register', AuthController.register)
router.post('/auth/login', AuthController.login)
router.post('/auth/validate-token', AuthController.validateToken)
router.get('/auth/me', AuthController.getMe)
router.post('/auth/logout', AuthController.logout)

export default router
