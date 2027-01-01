# ReachSocial for n8n

Version 0.8.0 adds TikTok Transcript (numeric video ID as text) and YouTube Chapters (11-character video ID). Select the operation when creating your key.

[![Verified on n8n Cloud](https://img.shields.io/badge/n8n_Cloud-verified-cc4535)](https://reachsocial.dev/integrations/n8n)

Get public data from Instagram, TikTok, YouTube, Reddit, X, Facebook, Bluesky, Pinterest, Threads, Twitch, Crossref, OpenAlex, Wikipedia and Wikidata with one [ReachSocial](https://reachsocial.dev/) key. Paid credits are off by default.

> The 24 research and readership actions require node 0.7.0. Keep data.attribution visible with your results. Check the [live catalog](https://reachsocial.dev/v1/services) before use.

## Installation

On **n8n Cloud**, select **+** on the canvas and search for **ReachSocial**. An owner or admin can install the verified node for the instance. If it is missing, enable **Verified Community Nodes** in the [Cloud admin panel](https://app.n8n.cloud/dashboard) and restart if needed. New actions may reach Cloud after npm.

In self-hosted n8n, open **Settings → Community Nodes → Install** and enter [`n8n-nodes-reachsocial`](https://www.npmjs.com/package/n8n-nodes-reachsocial). Or [import a workflow](#workflows) using built-in nodes.

## Credentials

1. [Create a scoped key](https://reachsocial.dev/app?utm_source=github&utm_campaign=template#keys). New verified accounts get 100 free successful calls once.
2. Paste the key alone into a **ReachSocial API** credential. Keep it out of workflow JSON and code.
3. Test **Account → Get Balance**, then try the [Instagram CSV example](examples/native-instagram.json).

## Operations

| Resource | Actions | Input |
| --- | --- | --- |
| Instagram | Get Profile, Get Feed, Get Highlight, Get Post, Get Comments | Profile, saved highlight, post or reel URL |
| TikTok | Get Profile, Get Feed, Get Video, Get Comments | Profile or video URL |
| YouTube | Get Channel, Get Feed, Get Video, Get Transcript | Channel or video URL, optional transcript language |
| Reddit | Search, Get Post, Get Comments | Query for search, post URL otherwise |
| X | Get Profile, Get Feed, Get Post | Profile or status URL |
| Facebook | Get Profile | Public profile URL |
| Bluesky | User Posts, Profile, User Search, Trending Topics | Handle, query or no input |
| Instagram | Location, Reels by Audio | Location ID or audio ID |
| Pinterest | Pin, Profile, User Boards | Pin ID or handle |
| Reddit | Comment Search, Community, Community Comments, Community Posts, Community Rules, Community Search, Popular Posts, User Comments, User Posts | Query, community, handle or no input |
| Threads | Profile, User Media, User Posts, Post, Post Search | Handle, handle and post code, or query |
| TikTok | User Collections, Comment Replies, Trending Videos, Hashtag Search, Trending Hashtags, Video Search, User Search | User ID, video and comment IDs, query or country code |
| Twitch | Team, Channel Videos, Games, Channel Clips, Profile | Team slug, handle or no input |
| YouTube | Channel Video Search, Video Comments, Hashtag Videos, Video Search, Search Suggestions, Channel Playlists | Channel ID, channel ID and query, video ID, tag or query |
| Crossref | Crossref Publications by Affiliation | `query` |
| Crossref | Crossref Publications by Author | `query` |
| Crossref | Crossref Book Search | `query` |
| Crossref | Crossref Conference Paper Search | `query` |
| Crossref | Crossref Dataset Search | `query` |
| Crossref | Crossref Journal Article Search | `query` |
| Crossref | Crossref Journal Publications | `issn` |
| Crossref | Crossref Journal Search | `query` |
| Crossref | Crossref Publisher Search | `query` |
| Crossref | Crossref Research Search | `query` |
| OpenAlex | OpenAlex Research Funder Search | `query` |
| OpenAlex | OpenAlex Institution Search | `query` |
| OpenAlex | OpenAlex Publication Counts by Year | `query` |
| OpenAlex | OpenAlex Publisher Search | `query` |
| OpenAlex | OpenAlex Publication Source Search | `query` |
| OpenAlex | OpenAlex Topic Search | `query` |
| OpenAlex | OpenAlex Paper Search | `query` |
| Wikidata | Wikidata Entity Search | `query` |
| Wikidata | Wikidata Social Account Identifiers | `entity` |
| Wikipedia | English Wikipedia Daily Article Views | `article`, `month` |
| Wikipedia | English Wikipedia Pageviews by Country | `month` |
| Wikipedia | English Wikipedia Daily Unique Devices | `month` |
| Wikipedia | English Wikipedia Most Viewed Pages | `month` |
| Wikipedia | English Wikipedia Daily Pageviews | `month` |
| Account | Get Balance, Recover Request | No input for balance, original request key for recovery |

For **Instagram → Get Profile**, enter `https://www.instagram.com/instagram/`. Each input produces one paired output. A successful response includes `request_id`, `service`, `status`, `data`, `cached` and `meta`. The node returns `requestKey` for recovery. Read the follower count at `{{ $json.data.profile.counts.followers }}`. Missing metrics may be null.

Feeds accept 1–30 items and saved highlights accept 1–50. The node fetches one page. Supply the previous `data.next_cursor` only where the cursor field is available. Each new page is a separate request. See [API documentation](https://reachsocial.dev/docs/api), [service catalog](https://reachsocial.dev/catalog) and [limits](https://reachsocial.dev/docs/limits.json).

## Spending and recovery

- **Allow Paid Credits** defaults to off. The node sends `X-Maximum-Credits: 0`. Successful calls can use your free allowance. Explicitly enabling paid credits permits at most one purchased request credit **per input item**. It never buys credits.
- For paid calls or Retry On Fail, first create a random UUID per input using **Crypto → Generate** and save it with the original input. Map `{{ $json.requestKey }}` into **Request Key**. A single free attempt can generate its own key. Use a fresh key for each distinct operation.
- For timeouts, connection errors or pending statuses, select **Account → Recover Request** and enter the original key. This checks the original request without a new execution. Retain the exact input and key until resolved. If the status requires reconciliation, contact [support](https://reachsocial.dev/contact).
- Restarting a workflow from the trigger generates new UUIDs. Recover uncertain requests before restarting. Keep execution data private and configure retention in n8n.

## Single-page actions

Use **Threads User Media** with a handle without @. For **TikTok User Collections**, supply a numeric user ID. **TikTok Comment Replies** takes the video ID and parent comment ID. Store both as strings to preserve every digit. **TikTok Trending Videos** takes a two-letter uppercase country code such as JP.

## Workflows

[Browse 87 single-action workflows and 13 multi-step recipes](library/README.md). Install the native ReachSocial node first. Choose a JSON file and use **Download raw file** on GitHub. Browse by platform and tags. Each recipe lists its maximum Free calls.

| Start here | What the workflow does |
| --- | --- |
| [Brand monitor](library/recipes/brand-monitor.json) | Review mentions from Reddit and Threads and compare with a previous snapshot. |
| [Market mood](library/recipes/market-mood.json) | Compare market language across three platforms. Inspect disagreements and thin samples. |
| [YouTube research](library/recipes/youtube-research.json) | Search videos, collect questions and find related moments in the transcript. |
| [Compare products](library/recipes/competitor-pulse.json) | Review comparable samples of feedback on two products. |
| [Annotation queue](library/recipes/label-queue.json) | Prepare deduplicated excerpts for independent human labeling. |

### HTTP workflows

Import a JSON file with **Import from File** and edit **Edit inputs**. In the HTTP Request node, use **Header Auth** with `Authorization` set to `Bearer YOUR_API_KEY`. Run the workflow and download the file. These templates use free calls only. Find recovery UUIDs in **Generate request keys**.

| Download JSON | What you get |
| --- | --- |
| [Instagram Competitor Tracker](https://raw.githubusercontent.com/INSTAGET-INC/n8n-nodes-reachsocial/main/workflows/instagram-competitor-tracker.json) | Deduplicated public profiles ranked by followers, with timestamps for comparing snapshots |
| [TikTok Viral Video Finder](https://raw.githubusercontent.com/INSTAGET-INC/n8n-nodes-reachsocial/main/workflows/tiktok-viral-video-finder.json) | Videos ranked against each creator's median views, with a flag at twice the median |
| [Reddit Lead Finder](https://raw.githubusercontent.com/INSTAGET-INC/n8n-nodes-reachsocial/main/workflows/reddit-lead-finder.json) | Deduplicated discussions ranked by English buying-intent phrases for human review |
| [YouTube to SEO Blog Post](https://raw.githubusercontent.com/INSTAGET-INC/n8n-nodes-reachsocial/main/workflows/youtube-to-seo-blog-post.json) | An editable Markdown draft with a target phrase, excerpt and timestamped quotations. Use a captioned video you have permission to reuse. Review and rewrite before publishing. |
| [UGC Campaign Performance](https://raw.githubusercontent.com/INSTAGET-INC/n8n-nodes-reachsocial/main/workflows/ugc-campaign-performance.json) | CSV of likes, comments, interactions and interactions per 100 views. Replace the placeholder with your campaign's Instagram post or reel URLs. |

The workflows do not send messages or publish content. They run on demand and store no history outside n8n. For tracking, retain dated exports. A request can fail if content is unavailable, the key lacks access or the free allowance is exhausted.

## Native examples

Import a JSON file into self-hosted n8n, select your ReachSocial credential,
review the sample input and run manually. Successful calls use your allowance.

[YouTube feed](examples/native-youtube-feed.json) ·
[YouTube transcript](examples/native-youtube-transcript.json) ·
[Reddit search](examples/native-reddit-search.json) ·
[TikTok profile](examples/native-tiktok-profile.json)

Starting with 0.2.0, requests to ReachSocial include the node version in
`X-ReachSocial-Client`. The credential test also sends
`X-ReachSocial-Event: credential-check` to distinguish setup from workflow runs.
There is no install callback or separate analytics request.

## Development

After building the node, run `npm run workflows` to regenerate the library and refresh tags. Edit the sources under `scripts/library/`. Run `npm test` to check operation coverage, tag consistency, safety and example execution against synthetic responses.

Use Node.js 24 and npm. Run `npm ci --ignore-scripts`, `npm run lint`, `npm run build` and `npm test`. Use `npm run dev` with Docker to open a local n8n instance. The node uses the n8n workflow runtime and has no external runtime dependencies. Tests use synthetic responses. Run `npx @n8n/scan-community-package .` before release.

Compare the built picker with the public catalog before releasing. This reads service metadata only.

```sh
curl -fsS --max-time 30 https://reachsocial.dev/v1/services | node scripts/check-catalog.cjs
```

The 65 additional operations return one page in `data.items`. Use a key scoped to the operation. Existing scopes stay unchanged. Keep IDs as strings.

Review [the API change checklist](AGENTS.md) when adding or changing an operation. See the [client guide](https://github.com/INSTAGET-INC/ReachSocial.dev/blob/main/docs/usage.md#use-n8n) for setup with the HTTP templates.

## License

[MIT](LICENSE) · [INSTAGET Inc.](https://instaget.online/) · [Release notes](CHANGELOG.md)
