const express = require("express");
const taskRoutes = require("./routes/tasks");
const { users, signToken } = require("./middleware/auth");
const { notFoundHandler, errorHandler } = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Osumare Tasks API is running",
    endpoints: {
      login: "POST /auth/login",
      tasks: "/tasks"
    }
  });
});

// Simple login route to get a Bearer token
app.post("/auth/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: "Username and password are required" });
  }

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) {
    return res.status(401).json({ error: "Invalid username or password" });
  }

  const token = signToken({
    username: user.username,
    role: user.role,
    exp: Date.now() + 2 * 60 * 60 * 1000 // 2 hours
  });

  res.status(200).json({
    token,
    user: { username: user.username, role: user.role }
  });
});

// Task routes
app.use("/tasks", taskRoutes);

// 404 and error handling
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
