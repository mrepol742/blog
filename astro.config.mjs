import cloudflare from "@astrojs/cloudflare";
import { cacheCloudflare } from "@astrojs/cloudflare/cache";
import react from "@astrojs/react";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { defineConfig, fontProviders } from "astro/config";
import emdash from "emdash/astro";

// Serve public pages from the Workers Cache. Publishing purges matching tags
// right away; maxAge only bounds staleness if a purge fails or is rate limited.
const cached = (...tags) => ({ maxAge: 3600, swr: 86400, tags: [...tags, "all"] });

export default defineConfig({
	output: "server",
	adapter: cloudflare(),
	image: {
		layout: "constrained",
		responsiveStyles: true,
		// Few, well-spaced widths: each one is a billed Cloudflare transformation.
		breakpoints: [480, 800, 1200, 1600],
	},
	cache: { provider: cacheCloudflare() },
	// Every route using Base.astro needs a rule: its cache hints alone would make
	// a page cacheable with Cloudflare's default lifetime.
	routeRules: {
		"/": cached("posts"),
		"/posts": cached("posts"),
		"/posts/[slug]": cached("posts"),
		"/pages/[slug]": cached("pages"),
		"/category/[slug]": cached("posts"),
		"/tag/[slug]": cached("posts"),
		"/search": { ...cached("posts"), maxAge: 300, swr: 300 },
		"/rss.xml": cached("posts"),
		"/sitemap.xml": cached("posts", "pages"),
		"/sitemap-[collection].xml": cached("posts", "pages"),
	},
	integrations: [
		react(),
		emdash({
			database: d1({ binding: "DB", session: "auto" }),
			storage: r2({ binding: "MEDIA" }),
			// Cached HTML is shared, so the editor toolbar has to load client-side.
			toolbar: "client",
		}),
	],
	fonts: [
		{
			provider: fontProviders.google(),
			name: "Maven Pro",
			cssVariable: "--font-body",
			weights: ["400 700"],
			styles: ["normal"],
			subsets: ["latin"],
			fallbacks: ["system-ui", "sans-serif"],
		},
		{
			provider: fontProviders.google(),
			name: "Sora",
			cssVariable: "--font-heading",
			weights: ["600 700"],
			styles: ["normal"],
			subsets: ["latin"],
			fallbacks: ["system-ui", "sans-serif"],
		},
		{
			provider: fontProviders.google(),
			name: "JetBrains Mono",
			cssVariable: "--font-mono",
			weights: ["400 500"],
			styles: ["normal"],
			subsets: ["latin"],
			fallbacks: ["monospace"],
		},
	],
	devToolbar: { enabled: false },
});
