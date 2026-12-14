import { defineConfig } from "drizzle-kit";
import { loadEnvFile } from "node:process";
import { parseEnv } from "./src/config/env.js";

loadEnvFile();

const env = parseEnv(process.env);

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dbCredentials: {
    host: env.POSTGRES_HOST,
    port: env.POSTGRES_PORT,
    database: env.POSTGRES_DB,
    user: env.POSTGRES_USER,
    password: env.POSTGRES_PASSWORD,
  },
});
