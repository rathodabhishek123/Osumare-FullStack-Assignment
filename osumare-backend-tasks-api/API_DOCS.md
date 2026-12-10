# API Documentation

Base URL: `http://localhost:3000`

---

## 1. Authentication

### `POST /auth/login`
Generates a signed Bearer token for protected endpoints.

**Request Body:**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Success Response (`200 OK`):**
```json
{
  "token": "eyJ1c2VybmFtZSI6ImFkbWluIiwicm9sZSI6ImFkbWluIn0.signature",
  "user": {
    "username": "admin",
    "role": "admin"
  }
}
```

**Error Response (`401 Unauthorized`):**
```json
{
  "error": "Invalid username or password"
}
```

---

## 2. Tasks Endpoints

### `GET /tasks`
Retrieves all tasks with optional filtering, sorting, and pagination.

**Query Parameters:**
- `page` (optional, default: `1`)
- `limit` (optional, default: `10`, max: `100`)
- `status` (optional): `pending` | `in-progress` | `completed`
- `priority` (optional): `low` | `medium` | `high`
- `search` (optional): keyword matched against `title` and `description`
- `sortBy` (optional, default: `id`): `id` | `title` | `status` | `priority` | `createdAt` | `updatedAt`
- `order` (optional, default: `asc`): `asc` | `desc`

**Sample Request:**
`GET /tasks?status=pending&sortBy=priority&order=desc&page=1&limit=5`

**Success Response (`200 OK`):**
```json
{
  "data": [
    {
      "id": 3,
      "title": "Write API documentation",
      "description": "Add sample curl requests and response payloads to README and API docs.",
      "status": "pending",
      "priority": "medium",
      "createdAt": "2026-12-10T08:45:00.000Z",
      "updatedAt": "2026-12-10T08:45:00.000Z"
    }
  ],
  "pagination": {
    "total": 1,
    "page": 1,
    "limit": 5,
    "totalPages": 1
  }
}
```

---

### `GET /tasks/:id`
Retrieves a single task by its numeric ID.

**Success Response (`200 OK`):**
```json
{
  "data": {
    "id": 1,
    "title": "Design landing page wireframe",
    "description": "Create responsive desktop and mobile wireframes in Figma.",
    "status": "completed",
    "priority": "high",
    "createdAt": "2026-12-08T10:00:00.000Z",
    "updatedAt": "2026-12-08T14:30:00.000Z"
  }
}
```

**Error Responses:**
- `400 Bad Request`: `{ "error": "Task ID must be a positive integer" }`
- `404 Not Found`: `{ "error": "Task with ID 99 not found" }`

---

### `POST /tasks` (Protected)
Creates a new task. Requires `Authorization: Bearer <token>`.

**Request Body:**
```json
{
  "title": "Test endpoints in Postman",
  "description": "Verify CRUD operations and status codes.",
  "status": "pending",
  "priority": "high"
}
```

**Success Response (`201 Created`):**
```json
{
  "data": {
    "id": 4,
    "title": "Test endpoints in Postman",
    "description": "Verify CRUD operations and status codes.",
    "status": "pending",
    "priority": "high",
    "createdAt": "2026-12-10T10:00:00.000Z",
    "updatedAt": "2026-12-10T10:00:00.000Z"
  }
}
```

**Error Responses:**
- `400 Bad Request`: `{ "error": "Title is required and must be a non-empty string" }`
- `401 Unauthorized`: `{ "error": "Authentication required. Provide a Bearer token." }`

---

### `PUT /tasks/:id` (Protected)
Updates an existing task by ID. Requires `Authorization: Bearer <token>`.

**Request Body:**
```json
{
  "title": "Test endpoints in Postman",
  "description": "Completed all CRUD tests.",
  "status": "completed",
  "priority": "high"
}
```

**Success Response (`200 OK`):**
```json
{
  "data": {
    "id": 4,
    "title": "Test endpoints in Postman",
    "description": "Completed all CRUD tests.",
    "status": "completed",
    "priority": "high",
    "createdAt": "2026-12-10T10:00:00.000Z",
    "updatedAt": "2026-12-10T10:15:00.000Z"
  }
}
```

---

### `DELETE /tasks/:id` (Protected - Admin Only)
Deletes a task by ID. Requires `Authorization: Bearer <token>` with `admin` role.

**Success Response (`200 OK`):**
```json
{
  "message": "Task deleted successfully",
  "data": {
    "id": 4,
    "title": "Test endpoints in Postman",
    "description": "Completed all CRUD tests.",
    "status": "completed",
    "priority": "high",
    "createdAt": "2026-12-10T10:00:00.000Z",
    "updatedAt": "2026-12-10T10:15:00.000Z"
  }
}
```

**Error Responses:**
- `403 Forbidden`: `{ "error": "Forbidden. Admin role is required for this action." }`
- `404 Not Found`: `{ "error": "Task with ID 4 not found" }`
