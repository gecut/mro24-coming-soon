import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { getEnv } from "@/lib/env";
import * as schema from "./schema";

function createDb() {
  return drizzle(postgres(getEnv().DATABASE_URL, { max: 5 }), { schema });
}

// Reuse one pool across hot reloads in development.
const globalForDb = globalThis as { __db?: ReturnType<typeof createDb> };

export function getDb() {
  globalForDb.__db ??= createDb();
  return globalForDb.__db;
}
