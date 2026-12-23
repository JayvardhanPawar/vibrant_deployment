const path = require("path");

// Load backend/.env explicitly.
// Hostinger environment variables already set by the platform remain available.
require("dotenv").config({
  path: path.resolve(__dirname, ".env")
});

const mysql = require("mysql2/promise");

// Validate required database configuration before creating the pool.
const requiredEnv = [
  "DB_HOST",
  "DB_NAME",
  "DB_USER",
  "DB_PASSWORD"
];

const missingEnv = requiredEnv.filter((key) => {
  return !process.env[key] || !String(process.env[key]).trim();
});

if (missingEnv.length > 0) {
  throw new Error(
    `Missing database environment variables: ${missingEnv.join(", ")}`
  );
}

const dbPort = Number(process.env.DB_PORT || 3306);

if (!Number.isInteger(dbPort) || dbPort < 1 || dbPort > 65535) {
  throw new Error("DB_PORT must be a valid TCP port number.");
}

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: dbPort,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  // Keep JavaScript/MySQL date handling aligned with India time.
  timezone: "+05:30",

  waitForConnections: true,
  connectionLimit: Number(process.env.DB_CONNECTION_LIMIT || 10),
  queueLimit: 0,

  connectTimeout: 15000,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000
});

// Set the MySQL session timezone whenever the pool creates a connection.
pool.on("connection", (connection) => {
  connection.query("SET time_zone = '+05:30'", (error) => {
    if (error) {
      console.error(
        "Failed to set MySQL session timezone:",
        error.code || "",
        error.message
      );
    }
  });
});

// Log unexpected pool-level errors without exposing credentials.
pool.on("error", (error) => {
  console.error(
    "MySQL pool error:",
    error.code || "",
    error.message
  );
});

module.exports = pool;
