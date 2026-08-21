import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_BASE_URL: z.string(),
  BETTER_AUTH_SECRET: z.string(),
  BETTER_AUTH_URL: z.string(),
  GOOGLE_CLIENT_ID: z.string(),
  GOOGLE_CLIENT_SECRET: z.string(),
  XATA_API_KEY: z.string(),
  DATABASE_URL_POSTGRES: z.string(),
  DATABASE_URL: z.string(),
  BUNNY_STORAGE_ACCESS_KEY: z.string(),
  BUNNY_LIBRARY_ID: z.string(),
  BUNNY_STREAM_ACCESS_KEY: z.string(),
  ARCJET_KEY: z.string(),
});

const parsedEnv = envSchema.safeParse(process.env);

if (parsedEnv.success === false) {
  console.error("❌ Invalid environment variables", parsedEnv.error.format());
  throw new Error("Invalid environment variables");
}

export const env = parsedEnv.data;
