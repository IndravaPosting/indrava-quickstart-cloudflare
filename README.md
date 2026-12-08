# indrava-quickstart-cloudflare

A Cloudflare Worker with a cron trigger that publishes a post through the
[Indrava](https://indrava.net) API on a schedule. Edit the text and channel, deploy, done.

## Run

```sh
git clone https://github.com/IndravaPosting/indrava-quickstart-cloudflare
cd indrava-quickstart-cloudflare
npm install

cp .dev.vars.example .dev.vars    # set INDRAVA_API_KEY for local runs
npm run dev                       # then: curl "http://localhost:8787/cdn-cgi/handler/scheduled"
```

The last command fires the cron handler by hand.

## Deploy

1. Set `CHANNEL_ID` (and `POST_TEXT`) in `wrangler.jsonc`. List your channel ids with
   `GET /channels`.
2. Store the key as a secret, not in the file:
   ```sh
   npx wrangler secret put INDRAVA_API_KEY
   ```
3. `npm run deploy`.

The cron is `0 9 * * *` (09:00 UTC daily): change `triggers.crons` to taste.

## Auth

Create an API key under **Developers** in the app with `posts:publish` (to publish) or only
`posts:write` (change `action` to `"draft"`). The handler passes an `idempotencyKey` built from
the cron's scheduled time, so a repeated trigger does not post twice.

## More

- Docs: https://indrava.forumulate.com
- Other starters and recipes: [indrava-examples](https://github.com/IndravaPosting/indrava-examples)

MIT licensed.
