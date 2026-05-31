/**
 * Static file server for the Gouldian Finch frontend (production preview).
 *
 * NOTE: The real backend for this store is raw PHP + MySQL and is meant to
 * run on Hostinger shared hosting (see deploy-build/ and the Hostinger zip).
 * This Bun server only serves the static React build (dist/) with SPA
 * fallback so the Runable platform publish/preview works. API calls to /api
 * will only function once deployed to Hostinger alongside the PHP backend.
 */
import { file } from "bun";
import { join, normalize } from "node:path";
import { existsSync, statSync } from "node:fs";

const PORT = Number(process.env.PORT || 4200);
const DIST = join(import.meta.dir, "..", "dist");
const INDEX = join(DIST, "index.html");

function safePath(pathname: string): string | null {
	// Decode + normalize, prevent path traversal outside DIST.
	let p = pathname;
	try {
		p = decodeURIComponent(pathname);
	} catch {
		/* keep raw */
	}
	const full = normalize(join(DIST, p));
	if (!full.startsWith(DIST)) return null;
	return full;
}

Bun.serve({
	port: PORT,
	idleTimeout: 30,
	async fetch(req) {
		const url = new URL(req.url);
		let pathname = url.pathname;

		// API/uploads are handled by PHP on the real host; not available here.
		if (pathname.startsWith("/api") || pathname.startsWith("/uploads")) {
			return new Response(
				JSON.stringify({
					error:
						"API runs on the PHP/MySQL backend (Hostinger). Not available in this static preview.",
				}),
				{ status: 503, headers: { "Content-Type": "application/json" } },
			);
		}

		if (pathname === "/") pathname = "/index.html";

		const target = safePath(pathname);
		if (target && existsSync(target) && statSync(target).isFile()) {
			return new Response(file(target));
		}

		// SPA fallback -> index.html
		if (existsSync(INDEX)) {
			return new Response(file(INDEX), {
				headers: { "Content-Type": "text/html; charset=utf-8" },
			});
		}

		return new Response("Not found", { status: 404 });
	},
});

console.log(`Gouldian Finch static server listening on http://0.0.0.0:${PORT}`);
