import { connectPostgres, postgresPool } from "./config/postgres.js";

const testConnection = async () => {
  try {
    await connectPostgres();

    const result = await postgresPool.query(`
      SELECT
        current_database() AS database,
        version() AS version
    `);

    console.log("Database details:", result.rows[0]);
  } catch (error) {
    console.error(error.message);
  } finally {
    await postgresPool.end();
  }
};

testConnection();