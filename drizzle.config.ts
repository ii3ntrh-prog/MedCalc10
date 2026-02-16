import { defineConfig } from "drizzle-kit";

// Database config is optional - only used when DATABASE_URL is set
export default defineConfig({
  out: "./migrations",
  schema: "./shared/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL || "postgresql://localhost:5432/dummy",
  },
});
