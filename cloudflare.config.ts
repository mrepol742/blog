import { bindings, defineConfig, triggers } from "cf/config";

export default defineConfig({
  worker: {
    name: "my-emdash-site",
    compatibilityDate: "2026-02-24",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "./src/worker.ts",
    triggers: [
      triggers.scheduled({
        schedule: "* * * * *",
      }),
    ],
    env: {
      EMDASH_SITE_URL: bindings.text("https://blog.melvinjonesrepol.com"),
      DB: bindings.d1({
        name: "my-emdash-site",
      }),
      MEDIA: bindings.r2({
        name: "my-emdash-media",
      }),
      BLOG_API_SECRET: bindings.secret(),
    },
  },
});
