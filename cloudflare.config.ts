import { bindings, defineConfig, triggers } from "cf/config";

export default defineConfig({
  worker: {
    name: "blog",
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
        id: "8f4d3608-c06d-42b4-8775-e4873c58ddae",
      }),
      SESSION: bindings.kv({
        id: "38d7aef1b970460ba5882a8afd7c81bb",
      }),
      MEDIA: bindings.r2({
        name: "my-emdash-media",
      }),
      BLOG_API_SECRET: bindings.secret(),
    },
  },
});
