import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";
import { env } from "./env";

config({ path: "./.env" });

export default defineConfig({
  schema: "./drizzle/schema.ts",
  out: "./drizzle/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: env.DATABASE_URL_POSTGRES,
  },
});
