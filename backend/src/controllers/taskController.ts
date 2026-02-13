import { Request, Response } from 'express'
import { Task, CreateTaskDto, UpdateTaskDto } from '../models/Task'

// In-memory database (replace with real database later)
let tasks: Task[] = [
  {
    id: 1,
    title: "ออกแบบ UI/UX สำหรับหน้า Dashboard",
    description: "สร้างออกแบบ mockup และ prototype ให้สวยงามและใช้งานง่าย",
    status: "todo",
    priority: "high",
    assignee: "สมชาย",
    type: "design",
    points: 5,
    ownerId: 1,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 2,
    title: "พัฒนา API สำหรับ Authentication",
    description: "สร้าง JWT token และ middleware สำหรับการยืนยันตัวตน",
    status: "todo",
    priority: "high",
    assignee: "สมหญิง",
    type: "task",
    points: 8,
    ownerId: 1,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 3,
    title: "แก้ไข Bug การแสดงผลบน Mobile",
    description: "ปรับ responsive design ให้รองรับหน้าจอขนาดต่างๆ",
    status: "inprogress",
    priority: "medium",
    assignee: "วิชัย",
    type: "bug",
    points: 3,
    ownerId: 2,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 4,
    title: "เขียน Unit Tests สำหรับ User Module",
    description: "เพิ่ม test coverage ให้ได้มากกว่า 80%",
    status: "inprogress",
    priority: "low",
    assignee: "สมชาย",
    type: "task",
    points: 5,
    ownerId: 1,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 5,
    title: "Integrate Payment Gateway",
    description: "เชื่อมต่อกับระบบชำระเงิน Stripe และ Omise",
    status: "done",
    priority: "high",
    assignee: "สมหญิง",
    type: "story",
    points: 13,
    ownerId: 2,
    createdAt: new Date(),
    updatedAt: new Date()
  },
]

let nextId = 6

export class TaskController {
  // GET /api/tasks - Get all tasks
  static getAllTasks = (_req: Request, res: Response): void => {
    res.json(tasks)
  }

  // GET /api/tasks/:id - Get task by ID
  static getTaskById = (req: Request, res: Response): void => {
    const id = parseInt(req.params.id)
    const task = tasks.find(t => t.id === id)
    
    if (!task) {
      res.status(404).json({ message: 'Task not found' })
      return
    }
    
    res.json(task)
  }

  // GET /api/tasks/status/:status - Get tasks by status
  static getTasksByStatus = (req: Request, res: Response): void => {
    const { status } = req.params
    const filteredTasks = tasks.filter(t => t.status === status)
    res.json(filteredTasks)
  }

  // POST /api/tasks - Create new task
  static createTask = (req: Request, res: Response): void => {
    const taskData: CreateTaskDto = req.body
    
    const newTask: Task = {
      id: nextId++,
      ...taskData,
      createdAt: new Date(),
      updatedAt: new Date()
    }
    
    tasks.push(newTask)
    res.status(201).json(newTask)
  }

  // PUT /api/tasks/:id - Update task
  static updateTask = (req: Request, res: Response): void => {
    const id = parseInt(req.params.id)
    const updateData: UpdateTaskDto = req.body
    const token = req.headers.authorization?.split(' ')[1]

    // Get current user ID from token
    let currentUserId: number | null = null
    if (token) {
      try {
        const decoded = JSON.parse(Buffer.from(token, 'base64').toString())
        currentUserId = decoded.userId
      } catch (error) {
        // Invalid token, continue with null
      }
    }

    const taskIndex = tasks.findIndex(t => t.id === id)
    
    if (taskIndex === -1) {
      res.status(404).json({ message: 'Task not found' })
      return
    }

    // Check ownership - only owner can update
    const task = tasks[taskIndex]
    if (currentUserId !== null && task.ownerId !== currentUserId) {
      res.status(403).json({ message: 'You do not have permission to update this task' })
      return
    }
    
    tasks[taskIndex] = {
      ...tasks[taskIndex],
      ...updateData,
      updatedAt: new Date()
    }
    
    res.json(tasks[taskIndex])
  }

  // DELETE /api/tasks/:id - Delete task
  static deleteTask = (req: Request, res: Response): void => {
    const id = parseInt(req.params.id)
    const token = req.headers.authorization?.split(' ')[1]

    // Get current user ID from token
    let currentUserId: number | null = null
    if (token) {
      try {
        const decoded = JSON.parse(Buffer.from(token, 'base64').toString())
        currentUserId = decoded.userId
      } catch (error) {
        // Invalid token, continue with null
      }
    }

    const taskIndex = tasks.findIndex(t => t.id === id)
    
    if (taskIndex === -1) {
      res.status(404).json({ message: 'Task not found' })
      return
    }

    // Check ownership - only owner can delete
    const task = tasks[taskIndex]
    if (currentUserId !== null && task.ownerId !== currentUserId) {
      res.status(403).json({ message: 'You do not have permission to delete this task' })
      return
    }
    
    tasks.splice(taskIndex, 1)
    res.status(204).send()
  }
}