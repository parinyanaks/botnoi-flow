# Botnoi Flow - Backend

RESTful API สำหรับ Botnoi Flow Project Management System

## 🛠️ Tech Stack

- **Node.js** - JavaScript Runtime
- **Express.js** - Web Framework
- **TypeScript** - Type-safe JavaScript
- **Helmet** - Security Middleware
- **CORS** - Cross-Origin Resource Sharing
- **Morgan** - HTTP Request Logger
- **Nodemon** - Auto-restart for Development

## 📁 โครงสร้างโปรเจค

```
backend/
├── src/
│   ├── controllers/           # Request Handlers
│   │   └── taskController.ts # Task CRUD operations
│   ├── routes/               # API Routes
│   │   └── taskRoutes.ts    # Task endpoints
│   ├── models/              # Data Models
│   │   └── Task.ts         # Task interface & DTOs
│   ├── middleware/         # Express Middleware
│   │   └── errorHandler.ts # Error handling
│   └── server.ts          # Main server file
├── dist/                  # Compiled JavaScript (auto-generated)
├── .env.example          # Environment variables template
├── tsconfig.json        # TypeScript configuration
└── nodemon.json        # Nodemon configuration
```

## 🚀 การติดตั้งและใช้งาน

### Installation

```bash
npm install
```

### Environment Setup

สร้างไฟล์ `.env`:

```bash
cp .env.example .env
```

แก้ไขค่าตามต้องการ:

```env
PORT=8000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

### Development

```bash
npm run dev
```

Server จะรันที่ `http://localhost:8000`

### Build

```bash
npm run build
```

Output: `dist/` directory

### Production

```bash
npm start
```

### Lint

```bash
npm run lint
```

## 📚 API Endpoints

### Base URL
```
http://localhost:8000/api
```

### Tasks

#### Get All Tasks
```http
GET /api/tasks
```

**Response:**
```json
[
  {
    "id": 1,
    "title": "Task Title",
    "description": "Task Description",
    "status": "todo",
    "priority": "high",
    "assignee": "John Doe",
    "type": "task",
    "points": 5,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

#### Get Task by ID
```http
GET /api/tasks/:id
```

**Response:**
```json
{
  "id": 1,
  "title": "Task Title",
  ...
}
```

#### Get Tasks by Status
```http
GET /api/tasks/status/:status
```

Parameters:
- `status`: `todo` | `inprogress` | `done`

#### Create Task
```http
POST /api/tasks
```

**Request Body:**
```json
{
  "title": "New Task",
  "description": "Task description",
  "status": "todo",
  "priority": "medium",
  "assignee": "John Doe",
  "type": "task",
  "points": 3
}
```

**Response:**
```json
{
  "id": 6,
  "title": "New Task",
  ...
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

#### Update Task
```http
PUT /api/tasks/:id
```

**Request Body:**
```json
{
  "status": "done",
  "priority": "low"
}
```

**Response:**
```json
{
  "id": 1,
  "status": "done",
  "priority": "low",
  ...
  "updatedAt": "2024-01-01T01:00:00.000Z"
}
```

#### Delete Task
```http
DELETE /api/tasks/:id
```

**Response:**
```
204 No Content
```

### Health Check

```http
GET /health
```

**Response:**
```json
{
  "status": "OK",
  "message": "Botnoi Flow API is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 📊 Data Models

### Task

```typescript
interface Task {
  id: number
  title: string
  description: string
  status: 'todo' | 'inprogress' | 'done'
  priority: 'low' | 'medium' | 'high'
  assignee: string
  type: 'task' | 'bug' | 'story' | 'design'
  points: number
  createdAt?: Date
  updatedAt?: Date
}
```

### DTOs

**CreateTaskDto:**
```typescript
interface CreateTaskDto {
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  assignee: string
  type: TaskType
  points: number
}
```

**UpdateTaskDto:**
```typescript
interface UpdateTaskDto {
  title?: string
  description?: string
  status?: TaskStatus
  priority?: TaskPriority
  assignee?: string
  type?: TaskType
  points?: number
}
```

## 🛡️ Security

- **Helmet** - Sets various HTTP headers for security
- **CORS** - Configured for allowed origins
- **Input Validation** - TypeScript type checking
- **Error Handling** - Global error handler

## 📝 Logging

Morgan middleware สำหรับ log HTTP requests:

```
GET /api/tasks 200 15.234 ms - 1024
POST /api/tasks 201 8.456 ms - 256
```

## 💾 Data Storage

ปัจจุบันใช้ **In-Memory Storage** (Array)

### การเพิ่มฐานข้อมูล

สามารถเพิ่มได้เช่น:

**PostgreSQL + Prisma:**
```bash
npm install prisma @prisma/client
npx prisma init
```

**MongoDB + Mongoose:**
```bash
npm install mongoose
```

**MySQL + TypeORM:**
```bash
npm install typeorm mysql2
```

## 🔧 Middleware

### Error Handler
- Global error handling
- Development vs Production error messages
- 404 Not Found handler

### CORS
- Configured origins
- Credentials support

### Security (Helmet)
- XSS Protection
- Content Security Policy
- DNS Prefetch Control

## 🚧 การพัฒนาต่อ

- [ ] Database Integration
- [ ] Authentication & Authorization
- [ ] Input Validation (Joi/Zod)
- [ ] Rate Limiting
- [ ] Caching (Redis)
- [ ] File Upload
- [ ] WebSocket Support
- [ ] Unit Tests
- [ ] API Documentation (Swagger)

## 🧪 Testing

```bash
# Coming soon
npm test
```

## 📄 License

MIT
