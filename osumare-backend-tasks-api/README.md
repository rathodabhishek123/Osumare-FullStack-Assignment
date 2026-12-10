# Osumare Tasks RESTful API

A simple RESTful API built with **Node.js** and **Express.js** to manage a collection of tasks stored in memory.

## Features
- Full CRUD operations (`GET`, `POST`, `PUT`, `DELETE`) on `/tasks`
- In-memory array storage (no database required)
- Input validation with appropriate HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `500`)
- Pagination, filtering (`status`, `priority`, `search`), and sorting (`sortBy`, `order`) on `GET /tasks`
- Token-based authentication (`POST /auth/login`) and role-based authorization (`admin` required for `DELETE /tasks/:id`)
- Centralized error handling for malformed JSON and unexpected errors

## Project Structure
```
backend/
├── data/
│   └── tasksStore.js
├── middleware/
│   ├── auth.js
│   └── errorHandler.js
├── routes/
│   └── tasks.js
├── server.js
├── package.json
├── API_DOCS.md
├── REPORT.md
├── postman_collection.json
└── README.md
```

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
   The API will run at `http://localhost:3000`.

## Demo Credentials
Use `POST /auth/login` to obtain a Bearer token for protected endpoints (`POST`, `PUT`, `DELETE`):
- **Admin** (can create, update, and delete tasks): `admin` / `admin123`
- **User** (can create and update tasks): `intern` / `intern123`

## Quick Test with curl
```bash
# 1. List tasks
curl http://localhost:3000/tasks

# 2. Login as admin
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'

# 3. Create a task (replace <TOKEN>)
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"title":"Deploy API","description":"Push code to GitHub","priority":"high"}'
```
