import { drizzle as drizzlePg } from "drizzle-orm/node-postgres";
import { drizzle as drizzleSqlite } from "drizzle-orm/bun-sqlite";
import { Database } from "bun:sqlite";
import { Pool } from "pg";

import * as sqliteSchema from "./schema.sqlite";
import * as pgSchema from "./schema.pg";

const dbType = process.env.DB_TYPE || "sqlite";

function createSqliteDb() {
	const fileName = process.env.DB_FILE_NAME || "local.db";
	const sqlite = new Database(fileName);
	sqlite.exec("PRAGMA journal_mode = WAL;");
	sqlite.exec("PRAGMA foreign_keys = ON;");
	return drizzleSqlite(sqlite, { schema: sqliteSchema });
}

function createPgDb() {
	const connectionString = process.env.DATABASE_URL;
	if (!connectionString) {
		throw new Error("DATABASE_URL is required when DB_TYPE is postgres");
	}
	const pool = new Pool({ connectionString });
	return drizzlePg(pool, { schema: pgSchema });
}

export const db = dbType === "postgres" ? createPgDb() : createSqliteDb();

export type Database = typeof db;

// Re-export the active schema's tables for use in repositories.
// Both schemas define the same table names, so this gives repositories
// the correct dialect's table references at runtime.
const activeSchema = dbType === "postgres" ? pgSchema : sqliteSchema;
export const { users, sessions, accounts, verifications } = activeSchema;
