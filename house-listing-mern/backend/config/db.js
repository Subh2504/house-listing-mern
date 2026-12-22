const { Pool } = require("pg");
const fs = require("fs");
const path = require("path");

require("dotenv").config({
  path: path.join(__dirname, "../.env"),
});

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing");
}

const url = new URL(process.env.DATABASE_URL);
url.searchParams.delete("sslmode");

const pool = new Pool({
  connectionString: url.toString(),

  ssl: {
    ca: fs.readFileSync(
      path.join(__dirname, "supabase-ca.cer"),
      "utf8"
    ),
    rejectUnauthorized: true,
  },

  max: 5,
  connectionTimeoutMillis: 10000,
  idleTimeoutMillis: 30000,
});

module.exports = pool;