import { Router } from 'express'
import { TaskController } from '../controllers/taskController'

const router = Router()

// Task routes
router.get('/tasks', TaskController.getAllTasks)
router.get('/tasks/:id', TaskController.getTaskById)
router.get('/tasks/status/:status', TaskController.getTasksByStatus)
router.post('/tasks', TaskController.createTask)
router.put('/tasks/:id', TaskController.updateTask)
router.delete('/tasks/:id', TaskController.deleteTask)

export default router
