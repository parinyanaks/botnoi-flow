# Botnoi Flow

โปรเจค Project Management System แบบ Jira-like ที่สร้างด้วย Next.js (Frontend) และ Node.js + Express (Backend)

![Botnoi Flow](https://img.shields.io/badge/Botnoi-Flow-blue)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Node.js](https://img.shields.io/badge/Node.js-20-green)

## 📋 สารบัญ

- [ภาพรวม](#ภาพรวม)
- [ฟีเจอร์](#ฟีเจอร์)
- [สถาปัตยกรรม](#สถาปัตยกรรม)
- [การติดตั้ง](#การติดตั้ง)
- [การใช้งาน](#การใช้งาน)
- [API Documentation](#api-documentation)
- [เทคโนโลยีที่ใช้](#เทคโนโลยีที่ใช้)

## 🎯 ภาพรวม

Botnoi Flow เป็นระบบจัดการโปรเจคแบบ Kanban Board คล้าย Jira ที่ออกแบบมาให้ใช้งานง่าย มี UI/UX ที่สวยงาม และรองรับการทำงานแบบ Real-time

## ✨ ฟีเจอร์

### Frontend
- 📊 **Kanban Board** - จัดการ tasks แบบ drag & drop
- 🎴 **Task Cards** - แสดงข้อมูลครบถ้วน (Priority, Assignee, Story Points)
- 🔍 **Search & Filter** - ค้นหาและกรอง tasks ตามเงื่อนไข
- 📱 **Responsive Design** - ใช้งานได้บนทุกอุปกรณ์
- 🎨 **Modern UI** - ออกแบบด้วย Tailwind CSS และ Shadcn UI
- 💾 **Real-time Updates** - อัพเดทข้อมูลแบบ real-time

### Backend
- 🚀 **RESTful API** - API ที่ออกแบบตาม REST principles
- 🔒 **Type Safety** - ใช้ TypeScript เพื่อความปลอดภัยของ type
- 📝 **CRUD Operations** - จัดการ tasks แบบครบถ้วน
- 🛡️ **Security** - มี middleware สำหรับความปลอดภัย
- 📊 **Logging** - ติดตามการทำงานของ API

## 🏗️ สถาปัตยกรรม

```
botnoi-flow/
├── frontend/          # Next.js Frontend Application
│   ├── app/           # Next.js App Router
│   ├── components/    # React Components
│   ├── services/      # API Service Layer
│   ├── types/         # TypeScript Types
│   └── lib/           # Utility Functions
│
└── backend/           # Node.js + Express Backend API
    ├── src/
    │   ├── controllers/    # Request Handlers
    │   ├── routes/         # API Routes
    │   ├── models/         # Data Models
    │   ├── middleware/     # Express Middleware
    │   └── server.ts       # Main Server File
    └── dist/              # Compiled JavaScript (Build output)
```

## 🚀 การติดตั้ง

### Prerequisites
- Node.js 18+ 
- npm, yarn, หรือ pnpm

### 1. Clone Repository

```bash
git clone <repository-url>
cd botnoi-flow
```

### 2. ติดตั้ง Backend

```bash
cd backend
npm install
cp .env.example .env
```

แก้ไขไฟล์ `.env`:
```env
PORT=8000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

### 3. ติดตั้ง Frontend

```bash
cd ../frontend
npm install
cp .env.example .env.local
```

แก้ไขไฟล์ `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 💻 การใช้งาน

### รัน Backend

```bash
cd backend
npm run dev
```

Backend จะรันที่ `http://localhost:8000`

### รัน Frontend

```bash
cd frontend
npm run dev
```

Frontend จะรันที่ `http://localhost:3000`

### Build สำหรับ Production

**Backend:**
```bash
cd backend
npm run build
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm start
```

## 📚 API Documentation

### Base URL
```
http://localhost:8000/api
```

### Endpoints

#### Tasks

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | ดึงข้อมูล tasks ทั้งหมด |
| GET | `/tasks/:id` | ดึงข้อมูล task ตาม ID |
| GET | `/tasks/status/:status` | ดึงข้อมูล tasks ตาม status |
| POST | `/tasks` | สร้าง task ใหม่ |
| PUT | `/tasks/:id` | อัพเดท task |
| DELETE | `/tasks/:id` | ลบ task |

#### Health Check

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | ตรวจสอบสถานะ server |

### Request/Response Examples

**GET /api/tasks**
```json
[
  {
    "id": 1,
    "title": "ออกแบบ UI/UX",
    "description": "สร้าง mockup",
    "status": "todo",
    "priority": "high",
    "assignee": "สมชาย",
    "type": "design",
    "points": 5,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

**POST /api/tasks**
```json
{
  "title": "Task ใหม่",
  "description": "รายละเอียด",
  "status": "todo",
  "priority": "medium",
  "assignee": "ชื่อ",
  "type": "task",
  "points": 3
}
```

## 🛠️ เทคโนโลยีที่ใช้

### Frontend
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Shadcn UI style
- **Icons:** Lucide React
- **HTTP Client:** Axios
- **State Management:** React Hooks

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Language:** TypeScript
- **Security:** Helmet, CORS
- **Logging:** Morgan
- **Dev Tools:** Nodemon, ts-node

## 📝 โครงสร้างข้อมูล

### Task Model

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

## 🔧 การพัฒนาต่อ

### เพิ่มฐานข้อมูล
ปัจจุบันใช้ in-memory storage สามารถเพิ่ม database ได้เช่น:
- PostgreSQL + Prisma
- MongoDB + Mongoose
- MySQL + TypeORM

### เพิ่ม Authentication
- JWT Token
- OAuth 2.0
- Session-based Auth

### เพิ่มฟีเจอร์
- Real-time updates (Socket.io)
- File attachments
- Comments & Activity Log
- Email notifications
- Team management

## 📄 License

MIT License - ใช้งานได้อย่างอิสระ

## 🤝 Contributing

ยินดีรับ Pull Requests และ Issues!

---

Made with ❤️ by Botnoi Flow Team
