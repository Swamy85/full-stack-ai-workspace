import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

export const postgresPool = new Pool({
  connectionString: process.env.POSTGRES_URL,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

export const connectPostgres = async () => {
  try {
    const result = await postgresPool.query("SELECT NOW()");

    console.log("PostgreSQL connected successfully!");
    console.log("Database time:", result.rows[0].now);
  } catch (error) {
    console.error("PostgreSQL connection failed:", error.message);
    throw error;
  }
};