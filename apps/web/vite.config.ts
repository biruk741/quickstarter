import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [
		// Tailwind MUST come before React
		tailwindcss(),
		react(),
	],
	resolve: {
		tsconfigPaths: true,
		dedupe: ["react", "react-dom"],
	},
	server: {
		port: 5173,
		proxy: {
			"/api": {
				target: "http://localhost:3000",
				changeOrigin: true,
			},
		},
	},
	build: {
		rolldownOptions: {
			output: {
				manualChunks(id) {
					if (id.includes("node_modules")) {
						if (id.includes("react")) return "react-vendor";
					}
				},
			},
		},
	},
});
