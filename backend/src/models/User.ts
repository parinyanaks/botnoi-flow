export type UserRole = 'member' | 'guest'

export interface User {
  id: number
  email: string
  name: string
  password: string
  role: UserRole
  createdAt?: Date
  updatedAt?: Date
}

export interface AuthResponse {
  user: Omit<User, 'password'>
  token: string
}

export interface LoginDto {
  email: string
  password: string
}

export interface RegisterDto {
  email: string
  name: string
  password: string
}
