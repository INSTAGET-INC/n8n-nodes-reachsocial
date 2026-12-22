# ReachSocial for n8n

[ReachSocial](https://reachsocial.dev/) returns public social data through one account API. Use a single n8n credential for 20 operations across Instagram, TikTok, YouTube, Reddit, X and Facebook. The node also checks your balance and retrieves an existing request by its original key.

**Start with a CSV in one run.** Download the [Instagram workflow](https://raw.githubusercontent.com/INSTAGET-INC/n8n-nodes-reachsocial/main/workflows/instagram-competitor-tracker.json), import it from a file, and follow [the setup steps](#workflows). It uses built-in n8n nodes. No community package installation is needed.

## Installation

On a self-hosted instance that permits community packages, use **Settings → Community Nodes → Install** and enter `n8n-nodes-reachsocial` once the package is on [npm](https://www.npmjs.com/package/n8n-nodes-reachsocial). See [n8n installation options](https://docs.n8n.io/integrations/community-nodes/installation/). For local development, see [Development](#development). Availability in the n8n Cloud node picker depends on n8n verification.

If npm shows only `0.0.0-stage`, use the [workflow downloads](https://github.com/INSTAGET-INC/n8n-nodes-reachsocial/releases/tag/v0.1.0) while the first package awaits approval. The placeholder contains no installable node.

## Credentials

1. Verify your email in the [ReachSocial workspace](https://reachsocial.dev/app). New eligible accounts receive 100 free successful calls once, shared across services.
2. Open **Keys**, create an API key with only the access you need, and save it securely.
3. In n8n, add a **ReachSocial API** credential. Paste just the key. Saving tests the connection with a read-only balance request.
4. Add **ReachSocial**, choose **Account → Get Balance**, and run once. Then try [the native example](examples/native-instagram.json).

Keep API keys in n8n credentials. Never paste real keys into workflow JSON, Code nodes, screenshots or issue reports.

## Operations

| Resource | Actions | Input |
| --- | --- | --- |
| Instagram | Get Profile, Get Feed, Get Highlight, Get Post, Get Comments | Profile, saved highlight, post or reel URL |
| TikTok | Get Profile, Get Feed, Get Video, Get Comments | Profile or video URL |
| YouTube | Get Channel, Get Feed, Get Video, Get Transcript | Channel or video URL, optional transcript language |
| Reddit | Search, Get Post, Get Comments | Query for search, post URL otherwise |
| X | Get Profile, Get Feed, Get Post | Profile or status URL |
| Facebook | Get Profile | Public profile URL |
| Account | Get Balance, Recover Request | No input for balance, original request key for recovery |

For **Instagram → Get Profile**, enter `https://www.instagram.com/instagram/`. Each input produces one paired output. A successful response includes `request_id`, `service`, `status`, `data`, `cached` and `meta`. The node returns `requestKey` for recovery. Read the follower count at `{{ $json.data.profile.counts.followers }}`. Missing metrics may be null.

Feeds accept 1–30 items and saved highlights accept 1–50. The node fetches one page. Supply the previous `data.next_cursor` only where the cursor field is available. Each new page is a separate request. See [API documentation](https://reachsocial.dev/docs/api), [service catalog](https://reachsocial.dev/catalog) and [limits](https://reachsocial.dev/docs/limits.json).

## Spending and recovery

- **Allow Paid Credits** defaults to off. The node sends `X-Maximum-Credits: 0`. Successful calls can use your free allowance. Explicitly enabling paid credits permits at most one purchased request credit **per input item**. It never buys credits.
- For paid calls or Retry On Fail, first create a random UUID per input using **Crypto → Generate** and save it with the original input. Map `{{ $json.requestKey }}` into **Request Key**. A single free attempt can generate its own key. Use a fresh key for each distinct operation.
- For timeouts, connection errors or pending statuses, select **Account → Recover Request** and enter the original key. This checks the original request without a new execution. Retain the exact input and key until resolved. If the status requires reconciliation, contact [support](https://reachsocial.dev/contact).
- Restarting a workflow from the trigger generates new UUIDs. Recover uncertain requests before restarting. Keep execution data private and configure retention in n8n.

## Workflows

All five templates use built-in n8n nodes, a manual trigger and free-only requests. Import a JSON file with **Import from File**. Edit the sample data in **Edit inputs**. On the HTTP Request node select **Header Auth** and create a credential with name `Authorization` and value `Bearer YOUR_REACHSOCIAL_API_KEY`, including the space. Click **Execute Workflow** and download the final binary file. The UUIDs for recovery are in **Generate request keys**.

| Download JSON | What you get |
| --- | --- |
| [Instagram Competitor Tracker](https://raw.githubusercontent.com/INSTAGET-INC/n8n-nodes-reachsocial/main/workflows/instagram-competitor-tracker.json) | Deduplicated public profiles ranked by followers, with timestamps for comparing snapshots |
| [TikTok Viral Video Finder](https://raw.githubusercontent.com/INSTAGET-INC/n8n-nodes-reachsocial/main/workflows/tiktok-viral-video-finder.json) | Videos ranked against each creator's median views, with a flag at twice the median |
| [Reddit Lead Finder](https://raw.githubusercontent.com/INSTAGET-INC/n8n-nodes-reachsocial/main/workflows/reddit-lead-finder.json) | Deduplicated discussions ranked by English buying-intent phrases for human review |
| [YouTube to SEO Blog Post](https://raw.githubusercontent.com/INSTAGET-INC/n8n-nodes-reachsocial/main/workflows/youtube-to-seo-blog-post.json) | An editable Markdown draft with a target phrase, excerpt and timestamped quotations. Use a captioned video you have permission to reuse. Review and rewrite before publishing. |
| [UGC Campaign Performance](https://raw.githubusercontent.com/INSTAGET-INC/n8n-nodes-reachsocial/main/workflows/ugc-campaign-performance.json) | CSV of likes, comments, interactions and interactions per 100 views. Replace the placeholder with your campaign's Instagram post or reel URLs. |

The workflows do not send messages or publish content. They run on demand and store no history outside n8n. For tracking, retain dated exports. A request can fail if content is unavailable, the key lacks access or the free allowance is exhausted.

## Development

Use Node.js 24 and npm. Run `npm ci --ignore-scripts`, `npm run lint`, `npm run build` and `npm test`. Use `npm run dev` with Docker to open a local n8n instance. The node uses the n8n workflow runtime and has no external runtime dependencies. Tests use synthetic responses. Run `npx @n8n/scan-community-package .` before release.

Compare the built picker with the public catalog before releasing. This reads service metadata only.

```sh
curl -fsS --max-time 30 https://reachsocial.dev/v1/services | node scripts/check-catalog.cjs
```

Review [the API change checklist](AGENTS.md) when adding or changing an operation. See the [client guide](https://github.com/INSTAGET-INC/ReachSocial.dev/blob/main/docs/usage.md#use-n8n) for setup with the HTTP templates.

## License

[MIT](LICENSE) · [INSTAGET Inc.](https://instaget.online/) · [Release notes](CHANGELOG.md)
