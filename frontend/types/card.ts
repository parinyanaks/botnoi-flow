export type CardStatus = 'todo' | 'inprogress' | 'done'
export type CardPriority = 'low' | 'medium' | 'high'
export type CardType = 'task' | 'bug' | 'story' | 'design'

export interface Card {
  id: number
  title: string
  description: string
  status: CardStatus
  priority: CardPriority
  assignee: string
  type: CardType
  points: number
  ownerId: number
  createdAt?: Date
  updatedAt?: Date
}

export interface Column {
  id: CardStatus
  title: string
  color: string
}
