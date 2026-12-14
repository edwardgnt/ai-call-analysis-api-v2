import { migrate } from "drizzle-orm/node-postgres/migrator";
import { parseEnv } from "../config/env.js";
import { createPool } from "../db/pool.js";
import { createDb } from "../db/client.js";

async function main(): Promise<void> {
  const env = parseEnv(process.env);
  const pool = createPool(env);

  try {
    const db = createDb(pool);

    console.log("Applying database migrations...");

    await migrate(db, {
      migrationsFolder: "./drizzle",
    });

    console.log("Database migrations applied successfully.");
  } finally {
    await pool.end();
  }
}

main().catch((error: unknown) => {
  console.error("Database migration failed:");
  console.error(error);

  process.exitCode = 1;
});
