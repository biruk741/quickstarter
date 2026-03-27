import { defineConfig } from "drizzle-kit";

export default defineConfig({
	dialect: "sqlite",
	schema: "./src/schema.sqlite.ts",
	out: "./drizzle/sqlite",
	dbCredentials: {
		url: process.env.DB_FILE_NAME || "local.db",
	},
});
