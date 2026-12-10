const express = require("express");
const { tasks, getNextId } = require("../data/tasksStore");
const { authenticate, authorizeAdmin } = require("../middleware/auth");

const router = express.Router();

const VALID_STATUSES = ["pending", "in-progress", "completed"];
const VALID_PRIORITIES = ["low", "medium", "high"];
const PRIORITY_RANK = { low: 1, medium: 2, high: 3 };

// Helper to parse and validate task ID from route params
function parseTaskId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return id;
}

// GET /tasks - list tasks with optional filtering, sorting, and pagination
router.get("/", (req, res) => {
  const { status, priority, search, sortBy = "id", order = "asc" } = req.query;
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 10));

  let result = [...tasks];

  // Filtering
  if (status) {
    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({
        error: `Invalid status filter. Allowed values: ${VALID_STATUSES.join(", ")}`
      });
    }
    result = result.filter((task) => task.status === status);
  }

  if (priority) {
    if (!VALID_PRIORITIES.includes(priority)) {
      return res.status(400).json({
        error: `Invalid priority filter. Allowed values: ${VALID_PRIORITIES.join(", ")}`
      });
    }
    result = result.filter((task) => task.priority === priority);
  }

  if (search && search.trim()) {
    const keyword = search.trim().toLowerCase();
    result = result.filter(
      (task) =>
        task.title.toLowerCase().includes(keyword) ||
        task.description.toLowerCase().includes(keyword)
    );
  }

  // Sorting
  const allowedSortFields = ["id", "title", "status", "priority", "createdAt", "updatedAt"];
  if (!allowedSortFields.includes(sortBy)) {
    return res.status(400).json({
      error: `Invalid sortBy field. Allowed values: ${allowedSortFields.join(", ")}`
    });
  }

  const sortOrder = order.toLowerCase() === "desc" ? -1 : 1;

  result.sort((a, b) => {
    if (sortBy === "priority") {
      return (PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]) * sortOrder;
    }
    if (typeof a[sortBy] === "number") {
      return (a[sortBy] - b[sortBy]) * sortOrder;
    }
    return String(a[sortBy]).localeCompare(String(b[sortBy])) * sortOrder;
  });

  // Pagination
  const total = result.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const startIndex = (page - 1) * limit;
  const paginatedTasks = result.slice(startIndex, startIndex + limit);

  res.status(200).json({
    data: paginatedTasks,
    pagination: {
      total,
      page,
      limit,
      totalPages
    }
  });
});

// GET /tasks/:id - get a single task by ID
router.get("/:id", (req, res) => {
  const id = parseTaskId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: "Task ID must be a positive integer" });
  }

  const task = tasks.find((item) => item.id === id);
  if (!task) {
    return res.status(404).json({ error: `Task with ID ${id} not found` });
  }

  res.status(200).json({ data: task });
});

// POST /tasks - create a new task (protected)
router.post("/", authenticate, (req, res) => {
  const { title, description, status = "pending", priority = "medium" } = req.body;

  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "Title is required and must be a non-empty string" });
  }

  if (typeof description !== "string" || !description.trim()) {
    return res.status(400).json({ error: "Description is required and must be a non-empty string" });
  }

  if (!VALID_STATUSES.includes(status)) {
    return res.status(400).json({
      error: `Invalid status. Allowed values: ${VALID_STATUSES.join(", ")}`
    });
  }

  if (!VALID_PRIORITIES.includes(priority)) {
    return res.status(400).json({
      error: `Invalid priority. Allowed values: ${VALID_PRIORITIES.join(", ")}`
    });
  }

  const now = new Date().toISOString();
  const newTask = {
    id: getNextId(),
    title: title.trim(),
    description: description.trim(),
    status,
    priority,
    createdAt: now,
    updatedAt: now
  };

  tasks.push(newTask);
  res.status(201).json({ data: newTask });
});

// PUT /tasks/:id - update an existing task (protected)
router.put("/:id", authenticate, (req, res) => {
  const id = parseTaskId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: "Task ID must be a positive integer" });
  }

  const task = tasks.find((item) => item.id === id);
  if (!task) {
    return res.status(404).json({ error: `Task with ID ${id} not found` });
  }

  const { title, description, status, priority } = req.body;

  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "Title is required and must be a non-empty string" });
  }

  if (typeof description !== "string" || !description.trim()) {
    return res.status(400).json({ error: "Description is required and must be a non-empty string" });
  }

  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    return res.status(400).json({
      error: `Invalid status. Allowed values: ${VALID_STATUSES.join(", ")}`
    });
  }

  if (priority !== undefined && !VALID_PRIORITIES.includes(priority)) {
    return res.status(400).json({
      error: `Invalid priority. Allowed values: ${VALID_PRIORITIES.join(", ")}`
    });
  }

  task.title = title.trim();
  task.description = description.trim();
  if (status !== undefined) task.status = status;
  if (priority !== undefined) task.priority = priority;
  task.updatedAt = new Date().toISOString();

  res.status(200).json({ data: task });
});

// DELETE /tasks/:id - delete a task (protected, admin only)
router.delete("/:id", authenticate, authorizeAdmin, (req, res) => {
  const id = parseTaskId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: "Task ID must be a positive integer" });
  }

  const index = tasks.findIndex((item) => item.id === id);
  if (index === -1) {
    return res.status(404).json({ error: `Task with ID ${id} not found` });
  }

  const [deletedTask] = tasks.splice(index, 1);
  res.status(200).json({
    message: "Task deleted successfully",
    data: deletedTask
  });
});

module.exports = router;
