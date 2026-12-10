const crypto = require("crypto");

const SECRET = process.env.AUTH_SECRET || "osumare-internship-secret-key";

// Demo users stored in memory
const users = [
  { username: "admin", password: "admin123", role: "admin" },
  { username: "intern", password: "intern123", role: "user" }
];

function signToken(payload) {
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto
    .createHmac("sha256", SECRET)
    .update(data)
    .digest("base64url");
  return `${data}.${signature}`;
}

function verifyToken(token) {
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [data, signature] = parts;
  const expectedSig = crypto
    .createHmac("sha256", SECRET)
    .update(data)
    .digest("base64url");

  if (signature !== expectedSig) return null;

  try {
    const payload = JSON.parse(Buffer.from(data, "base64url").toString("utf8"));
    if (payload.exp && Date.now() > payload.exp) {
      return null;
    }
    return payload;
  } catch (err) {
    return null;
  }
}

function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      error: "Authentication required. Provide a Bearer token."
    });
  }

  const token = authHeader.slice(7).trim();
  const user = verifyToken(token);

  if (!user) {
    return res.status(401).json({
      error: "Invalid or expired token."
    });
  }

  req.user = user;
  next();
}

function authorizeAdmin(req, res, next) {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({
      error: "Forbidden. Admin role is required for this action."
    });
  }
  next();
}

module.exports = {
  users,
  signToken,
  authenticate,
  authorizeAdmin
};
