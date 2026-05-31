import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import path from "path";

export default defineConfig(() => {
	return {
		base: "./",
		plugins: [react(), tailwind()],
		resolve: {
			alias: {
				"@": path.resolve(__dirname, "./src/web"),
			},
		},
		build: {
			outDir: "dist",
			emptyOutDir: true,
		},
		server: {
			port: 4200,
			allowedHosts: true,
			hmr: { overlay: false },
			cors: false,
			proxy: {
				"/api": {
					target: "http://127.0.0.1:8787",
					changeOrigin: true,
				},
				"/uploads": {
					target: "http://127.0.0.1:8787",
					changeOrigin: true,
				},
			},
		},
	};
});
