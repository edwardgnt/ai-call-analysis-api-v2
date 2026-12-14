import { sql } from "drizzle-orm";
import { parseEnv } from "../config/env.js";
import { createPool } from "../db/pool.js";
import { createDb } from "../db/client.js";

async function main(): Promise<void> {
  const env = parseEnv(process.env);
  const pool = createPool(env);

  try {
    const db = createDb(pool);

    const result = await db.execute(sql`SELECT 1 AS connection_test`);

    console.log("PostgreSQL connection successful.");
    console.log(result.rows);
  } finally {
    await pool.end();
  }
}

main().catch((error: unknown) => {
  console.error("Database connectivity check failed.");

  if (error instanceof Error) {
    console.error(error.message);
  }

  process.exitCode = 1;
});
