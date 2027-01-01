# Release notes

## 0.8.0

Add TikTok Transcript and YouTube Chapters. Both take an ID and return one page of timestamped items. The tagged library covers 87 read operations. No changes to existing workflows, key scopes or Free-only defaults.

## 0.7.0

Add 24 opt-in metadata actions across Wikipedia, Wikidata, Crossref and OpenAlex. Retain the existing authorization, recovery and Free-only defaults.

## 0.6.0

Add Reddit User Comments, Reddit User Posts, TikTok Video Search, TikTok User Search, Twitch Channel Clips, Twitch Profile, YouTube Channel Playlists. Each returns a single page. Existing keys keep their scopes.

The library now covers all 61 read operations. It also includes 13 research recipes, five HTTP templates and five native examples, all tagged.

## 0.5.0

Add 12 first-page operations across seven platforms. Trending topics, popular Reddit posts and Twitch games require no input. Keep existing workflow fields and Free-only defaults.

## 0.4.0

- Add Threads user media, TikTok user collections, comment replies and trending videos. Keep existing workflow inputs and Free-only defaults.

## 0.3.0

- Add 18 first-page operations across Bluesky, Pinterest, Reddit, Threads, Twitch and YouTube. Preserve saved workflow inputs and Free-only defaults.

## 0.2.0 · Unreleased

- Add four manual native examples and clearer guidance when a request fails.
- Identify the node version and credential checks on existing API calls.
- Check archive contents, dependency signatures and runtime advisories in CI.
- Keep all 20 operations, saved parameters, recovery and Free-only defaults.

## 0.1.0 · 2026-12-22

- Added 20 data operations across six platforms, API key authentication,
  Get Balance and Recover Request. Purchased credits are disabled by default.
- Released [five HTTP workflows and one native example](https://github.com/INSTAGET-INC/n8n-nodes-reachsocial/releases/tag/v0.1.0).
- Passed 33 offline tests and a local package scan. Imported all five HTTP
  workflows in isolated n8n 3.7.4. Ran the Instagram HTTP and native examples
  against synthetic responses and checked distinct keys, zero paid allowance
  and descending CSV order. Live authentication and provider calls remain untested.
- Published [npm 0.1.0](https://www.npmjs.com/package/n8n-nodes-reachsocial/v/0.1.0)
  with [signed provenance](https://search.sigstore.dev/?logIndex=4549278868).
  The published package passed the n8n scanner. [Review steps](docs/creator-portal.md).
