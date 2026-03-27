import type { AppType } from "@quickstarter/api/src/index";
import { hc } from "hono/client";

const baseUrl =
	typeof window !== "undefined"
		? window.location.origin
		: "http://localhost:3000";

export const api = hc<AppType>(baseUrl, {
	init: {
		credentials: "include",
	},
});
