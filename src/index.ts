import { createClient } from "@indrava/sdk";

interface Env {
  INDRAVA_API_KEY: string; // secret
  INDRAVA_BASE_URL?: string;
  CHANNEL_ID: string;
  POST_TEXT: string;
}

export default {
  // Runs on every cron in wrangler.jsonc.
  async scheduled(controller, env): Promise<void> {
    const indrava = createClient({
      token: env.INDRAVA_API_KEY,
      baseUrl: env.INDRAVA_BASE_URL ?? "https://api.indrava.net",
    });
    const post = await indrava.posts.save({
      action: "now", // publish at once; use "draft" to review in the app first
      parts: [{ text: env.POST_TEXT }],
      targets: [{ channelId: env.CHANNEL_ID }],
      // Cron can fire twice for one slot: the same key returns the first post, not a second one.
      idempotencyKey: `cron-${controller.scheduledTime}`,
    });
    console.log(`Posted ${post.id}`);
  },

  // Open the Worker's URL to see it is alive; it posts nothing.
  async fetch(): Promise<Response> {
    return new Response("indrava-quickstart: posting runs on the cron trigger.\n");
  },
} satisfies ExportedHandler<Env>;
