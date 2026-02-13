export type TaskStatus = 'todo' | 'inprogress' | 'done'
export type TaskPriority = 'low' | 'medium' | 'high'
export type TaskType = 'task' | 'bug' | 'story' | 'design'

export interface Task {
  id: number
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  assignee: string
  type: TaskType
  points: number
  ownerId: number
  createdAt?: Date
  updatedAt?: Date
}

export interface CreateTaskDto {
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  assignee: string
  type: TaskType
  points: number
  ownerId: number
}

export interface UpdateTaskDto {
  title?: string
  description?: string
  status?: TaskStatus
  priority?: TaskPriority
  assignee?: string
  type?: TaskType
  points?: number
}
