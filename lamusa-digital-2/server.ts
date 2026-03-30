import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || "super-secret-key-for-dev";

// Initialize Database
const db = new Database("app.db");

// Create Tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'client',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS activities (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER NOT NULL,
    type TEXT NOT NULL, -- 'loan' or 'thrift'
    details TEXT NOT NULL, -- JSON string of details
    status TEXT DEFAULT 'pending',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES users(id)
  );
`);

// Create default admin if not exists
const adminEmail = "admin@lamusa.com";
const adminExists = db.prepare("SELECT * FROM users WHERE email = ?").get(adminEmail);
if (!adminExists) {
  const hashedPassword = bcrypt.hashSync("admin123", 10);
  db.prepare("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)").run(
    "Admin",
    adminEmail,
    hashedPassword,
    "admin"
  );
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Middleware to verify JWT
  const authenticateToken = (req: any, res: any, next: any) => {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if (token == null) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
      if (err) return res.sendStatus(403);
      req.user = user;
      next();
    });
  };

  const requireAdmin = (req: any, res: any, next: any) => {
    if (req.user.role !== "admin") return res.sendStatus(403);
    next();
  };

  // --- Auth Routes ---
  app.post("/api/auth/register", (req, res) => {
    const { name, email, password } = req.body;
    try {
      const hashedPassword = bcrypt.hashSync(password, 10);
      const stmt = db.prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)");
      const info = stmt.run(name, email, hashedPassword);
      
      const token = jwt.sign({ id: info.lastInsertRowid, email, role: "client" }, JWT_SECRET);
      res.json({ token, user: { id: info.lastInsertRowid, name, email, role: "client" } });
    } catch (error: any) {
      if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
        res.status(400).json({ error: "Email already exists" });
      } else {
        res.status(500).json({ error: "Registration failed" });
      }
    }
  });

  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;
    const user: any = db.prepare("SELECT * FROM users WHERE email = ?").get(email);

    if (!user || !bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET);
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  });

  app.get("/api/auth/me", authenticateToken, (req: any, res) => {
    const user: any = db.prepare("SELECT id, name, email, role, createdAt FROM users WHERE id = ?").get(req.user.id);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json({ user });
  });

  // --- Client Routes ---
  app.get("/api/client/activities", authenticateToken, (req: any, res) => {
    const activities = db.prepare("SELECT * FROM activities WHERE userId = ? ORDER BY createdAt DESC").all(req.user.id);
    res.json({ activities: activities.map((a: any) => ({ ...a, details: JSON.parse(a.details) })) });
  });

  app.post("/api/client/apply-loan", authenticateToken, (req: any, res) => {
    const { amount, type, duration, interest, totalRepayment } = req.body;
    const details = JSON.stringify({ amount, type, duration, interest, totalRepayment });
    const stmt = db.prepare("INSERT INTO activities (userId, type, details) VALUES (?, ?, ?)");
    const info = stmt.run(req.user.id, "loan", details);
    res.json({ success: true, activityId: info.lastInsertRowid });
  });

  app.post("/api/client/join-thrift", authenticateToken, (req: any, res) => {
    const { plan, amount } = req.body;
    const details = JSON.stringify({ plan, amount });
    const stmt = db.prepare("INSERT INTO activities (userId, type, details) VALUES (?, ?, ?)");
    const info = stmt.run(req.user.id, "thrift", details);
    res.json({ success: true, activityId: info.lastInsertRowid });
  });

  // --- Admin Routes ---
  app.get("/api/admin/clients", authenticateToken, requireAdmin, (req: any, res) => {
    const clients = db.prepare("SELECT id, name, email, createdAt FROM users WHERE role = 'client' ORDER BY createdAt DESC").all();
    res.json({ clients });
  });

  app.get("/api/admin/client/:id/activities", authenticateToken, requireAdmin, (req: any, res) => {
    const activities = db.prepare("SELECT * FROM activities WHERE userId = ? ORDER BY createdAt DESC").all(req.params.id);
    res.json({ activities: activities.map((a: any) => ({ ...a, details: JSON.parse(a.details) })) });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
    app.get("*", (req, res) => {
      res.sendFile("dist/index.html", { root: "." });
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
