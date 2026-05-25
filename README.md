# 🐳 MERN Todo App with Docker

A full stack Todo application built with MERN stack and fully containerized with Docker.

---

## 🏗️ Architecture
Browser → localhost:8080
↓
[ Nginx ]         ← Reverse Proxy
↙       ↘
[Frontend]   [Backend]   ← React + Node.js
↓
[MongoDB]    ← Database

## 🛠️ Tech Stack

| Layer         | Technology        |
|---------------|-------------------|
| Frontend      | React + Vite      |
| Backend       | Node.js + Express |
| Database      | MongoDB           |
| Reverse Proxy | Nginx             |
| Container     | Docker            |
| Orchestration | Docker Compose    |

---

## 📁 Project Structure
mern-todo/
├── backend/
│    ├── server.js         → Express API
│    ├── Dockerfile        → Backend container
│    └── package.json      → Dependencies
├── frontend/
│    ├── src/
│    │    ├── App.jsx      → Todo UI
│    │    └── main.jsx     → Entry point
│    ├── Dockerfile        → Frontend container
│    └── package.json      → Dependencies
├── nginx/
│    └── nginx.conf        → Routing rules
├── docker-compose.yml     → All containers
└── README.md              → This file

---

## 🐳 Containers

| Container | Image         | Port  | Purpose          |
|-----------|---------------|-------|------------------|
| nginx     | nginx:latest  | 8080  | Reverse Proxy    |
| frontend  | node:20-alpine| 3000  | React App        |
| backend   | node:20-alpine| 5000  | Express API      |
| mongodb   | mongo:latest  | 27017 | Database         |

---

## 🚀 How to Run

### Prerequisites
- Docker Desktop installed and running
- Git (optional)

### Clone and Run
```bash
# Clone the project
git clone https://github.com/rishabhdev06/mern-todo.git

# Go to project folder
cd mern-todo

# Start all containers
docker compose up -d --build

# Open in browser
http://localhost:8080
```

### Stop the App
```bash
docker compose down
```

### Rebuild after changes
```bash
docker compose up -d --build
```

---

## 📡 API Endpoints

| Method | Endpoint          | Description      |
|--------|-------------------|------------------|
| GET    | /api/todos        | Get all todos    |
| POST   | /api/todos        | Create todo      |
| PUT    | /api/todos/:id    | Update todo      |
| DELETE | /api/todos/:id    | Delete todo      |

### Test API
```bash
# Get all todos
http://localhost:5000/api/todos

# Health check
http://localhost:5000/health
```

---

## 🔄 Request Flow

User opens http://localhost:8080
Nginx receives request
/ routes → Frontend (React)
/api routes → Backend (Node.js)
Backend queries MongoDB
Data returns to Frontend
React displays todos


---

## 💾 Data Persistence
MongoDB data is stored in a Docker volume:
mongodata → /data/db inside container
Data survives:
✅ Container restarts
✅ Container deletion
✅ docker compose down

---

## 🐳 Docker Commands

```bash
# Start everything
docker compose up -d --build

# Stop everything
docker compose down

# Check running containers
docker compose ps

# View logs
docker compose logs backend
docker compose logs frontend
docker compose logs mongodb

# Rebuild specific service
docker compose up -d --build backend
docker compose up -d --build frontend

# Remove everything including volumes
docker compose down -v
```

---

## 🌐 Networking
All containers on: mern-todo_default network
Communication:
nginx    → frontend:3000
nginx    → backend:5000
backend  → mongodb:27017

---

## ❌ Common Errors & Fixes

| Error | Fix |
|-------|-----|
| 502 Bad Gateway | Check if frontend container is running |
| 500 Internal Server Error | Check backend logs |
| MongoDB not connected | Wait 30s for MongoDB to start |
| Port already in use | Run docker rm -f <container> |
| crypto is not defined | Use Node 20 in Dockerfile |

---

## 🏆 Docker Hub

```bash
# Pull and run directly from Docker Hub
docker pull rishabhdev06/mern-todo-backend:v1
docker pull rishabhdev06/mern-todo-frontend:v1
```

---

## 👨‍💻 Author

**Rishabh**
- Docker Hub: rishabhdev06
- Built while learning Docker! 🐳