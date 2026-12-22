import path from "node:path";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import { getDb } from "./index";

/** Runs on server start. Safe because this app is deployed as one instance. */
export async function runMigrations() {
  try {
    await migrate(getDb(), {
      migrationsFolder: path.join(process.cwd(), "drizzle"),
    });
  } catch (error) {
    console.error("Database migration failed, stopping the server.", error);
    // Exit so the container restarts instead of serving a form that cannot save.
    process.exit(1);
  }
}
