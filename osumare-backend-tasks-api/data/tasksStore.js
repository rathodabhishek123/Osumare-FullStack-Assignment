// In-memory task list and simple ID counter
let nextId = 4;

const tasks = [
  {
    id: 1,
    title: "Design landing page wireframe",
    description: "Create responsive desktop and mobile wireframes in Figma.",
    status: "completed",
    priority: "high",
    createdAt: "2026-12-08T10:00:00.000Z",
    updatedAt: "2026-12-08T14:30:00.000Z"
  },
  {
    id: 2,
    title: "Build REST API endpoints",
    description: "Implement CRUD routes for tasks using Express.js and in-memory storage.",
    status: "in-progress",
    priority: "high",
    createdAt: "2026-12-09T09:15:00.000Z",
    updatedAt: "2026-12-09T11:00:00.000Z"
  },
  {
    id: 3,
    title: "Write API documentation",
    description: "Add sample curl requests and response payloads to README and API docs.",
    status: "pending",
    priority: "medium",
    createdAt: "2026-12-10T08:45:00.000Z",
    updatedAt: "2026-12-10T08:45:00.000Z"
  }
];

function getNextId() {
  return nextId++;
}

module.exports = {
  tasks,
  getNextId
};
