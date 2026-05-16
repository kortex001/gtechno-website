import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.warn("DATABASE_URL not set - database features will be disabled");
  // Create a dummy pool for now
}

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

export const pool = databaseUrl
  ? (globalForDb.__arenaNextJsPostgresqlPool ??
    new Pool({
      connectionString: databaseUrl,
      // SSL configuration for hosted databases
      ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false,
      // Connection pooling settings for serverless
      max: 1,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 10000,
    }))
  : null;

if (process.env.NODE_ENV !== "production" && pool) {
  globalForDb.__arenaNextJsPostgresqlPool = pool;
}

export const db = pool ? drizzle(pool) : null;
