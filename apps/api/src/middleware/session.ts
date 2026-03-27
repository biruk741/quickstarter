import type { Context, Next } from "hono";

import { auth } from "../lib/auth";

export async function sessionMiddleware(c: Context, next: Next) {
	const session = await auth.api.getSession({
		headers: c.req.raw.headers,
	});

	if (session) {
		c.set("session" as never, session);
		c.set("user" as never, session.user);
	}

	await next();
}
