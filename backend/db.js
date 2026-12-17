
const mysql = require("mysql2/promise");
require("dotenv").config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  timezone: "+05:30",

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,

  connectTimeout: 15000,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000
});

// Set timezone on every new connection.
pool.on("connection", (connection) => {
  connection.query("SET time_zone = '+05:30'", (error) => {
    if (error) {
      console.error(
        "Failed to set MySQL session timezone:",
        error.message
      );
    }
  });
});

// Handle unexpected pool-level errors.
pool.on("error", (error) => {
  console.error("MySQL pool error:", error.code, error.message);
});

module.exports = pool;


