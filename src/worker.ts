// The class entrypoint (not the object handler) lets Cron Triggers purge the
// Workers Cache when a scheduled post goes live.
export { EmDashWorker as default, PluginBridge } from "@emdash-cms/cloudflare/worker";
