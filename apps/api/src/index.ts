import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";

import { auth } from "./lib/auth";
import { sessionMiddleware } from "./middleware/session";
import { authRoutes } from "./routes/auth";
import { healthRoutes } from "./routes/health";

const app = new Hono()
	.use("*", logger())
	.use(
		"*",
		cors({
			origin: process.env.FRONTEND_URL || "http://localhost:5173",
			credentials: true,
			allowHeaders: ["Content-Type", "Authorization"],
			allowMethods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
		}),
	)
	.route("/api/auth", authRoutes)
	.route("/api", healthRoutes)
	.use("/api/*", sessionMiddleware)
	.get("/api/me", async (c) => {
		const session = c.get("session" as never);
		if (!session) {
			return c.json({ error: "Unauthorized" }, 401);
		}
		return c.json(session);
	});

export type AppType = typeof app;

const port = Number.parseInt(process.env.PORT || "3000", 10);

export default {
	port,
	fetch: app.fetch,
};

// biome-ignore lint/suspicious/noConsole: startup log is intentional
console.log(`API server running on port ${port}`);
