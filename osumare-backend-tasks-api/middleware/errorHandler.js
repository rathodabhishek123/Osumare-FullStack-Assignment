// Handle unknown routes
function notFoundHandler(req, res) {
  res.status(404).json({
    error: `Route ${req.method} ${req.originalUrl} not found`
  });
}

// Handle unexpected server errors and malformed JSON
function errorHandler(err, req, res, next) {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON payload" });
  }

  console.error("Server error:", err.message);
  res.status(err.status || 500).json({
    error: err.message || "Internal server error"
  });
}

module.exports = {
  notFoundHandler,
  errorHandler
};
