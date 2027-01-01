# Creator Portal submission draft

## Review status

Candidate 0.8.0 adds TikTok Transcript and YouTube Chapters. [Version 0.7.0](https://github.com/INSTAGET-INC/n8n-nodes-reachsocial/releases/tag/v0.7.0) covers 85 actions. Keep publication on hold until all actions appear in the live catalog. The workflow library requires a matching node version.

The [n8n catalog](https://api.n8n.io/api/community-nodes?filters%5BnodeDescription%5D%5B%24containsi%5D=reachsocial) listed ReachSocial as published on n8n Cloud at 0.3.0 on January 1, 2027.

[npm 0.6.0](https://www.npmjs.com/package/n8n-nodes-reachsocial/v/0.6.0) covers 61 read actions. Its archive matched the staged build and passed the n8n scanner. See the [GitHub release](https://github.com/INSTAGET-INC/n8n-nodes-reachsocial/releases/tag/v0.6.0). Cloud updates and workflow template reviews are separate.

## Evidence collected on December 22, 2026

[npm 0.1.0](https://www.npmjs.com/package/n8n-nodes-reachsocial/v/0.1.0) matches the
[GitHub release](https://github.com/INSTAGET-INC/n8n-nodes-reachsocial/releases/tag/v0.1.0) byte for byte.
The n8n package scanner passed all checks, including [provenance](https://search.sigstore.dev/?logIndex=4549278868)
for [build b93df5e](https://github.com/INSTAGET-INC/n8n-nodes-reachsocial/actions/runs/51132459371).
See [offline checks](../CHANGELOG.md). At the time of this check the initial submission was pending.

## Node listing

- **Package** — [n8n-nodes-reachsocial](https://www.npmjs.com/package/n8n-nodes-reachsocial)
- **Display name** — ReachSocial
- **Publisher** — INSTAGET Inc.
- **Category** — Marketing & Content, Analytics
- **Repository** — https://github.com/INSTAGET-INC/n8n-nodes-reachsocial
- **API reference** — https://reachsocial.dev/docs/api#n8n
- **Setup and examples** — https://github.com/INSTAGET-INC/n8n-nodes-reachsocial#credentials

### Short description

Get public profiles, posts, feeds, comments and transcripts across ten platforms. Search Reddit, check your balance and recover requests.

### What the integration does

ReachSocial provides normalized public social data for Instagram, TikTok, YouTube, X, Facebook, Reddit, Bluesky, Pinterest, Threads and Twitch. The node connects exclusively to reachsocial.dev. Users authenticate once with a ReachSocial account API key. ReachSocial handles source access, response normalization, usage limits, credit accounting and request recovery. No separate social network credentials are required.

For example, an agency can pass a list of Instagram profile URLs to Get Profile, sort the returned follower counts and export a dated competitor snapshot. A content team can compare recent TikTok videos against each creator's median or prepare a timestamped transcript for editorial review.

### Reviewer walkthrough

1. Install the published package on an isolated instance. Create a ReachSocial account at https://reachsocial.dev/app and verify the email address. Create a scoped key and enter it in the ReachSocial API credential.
2. Run Account → Get Balance. Confirm the response includes free and paid balances. This step requires no provider call.
3. With approval to use the reviewer's free allowance, import the [native example](../examples/native-instagram.json), select the credential, use one public handle and leave Allow Paid Credits off. Run once. Confirm a CSV with a follower count.
4. Copy the UUID from Generate request keys into Account → Recover Request. Confirm the previous request ID and result are returned. Keep credentials and keys out of submitted screenshots.
5. Review the [HTTP templates](../workflows) for use without the community package.

### Before submitting

- Supply a verified service-domain contact if available.
- Identify INSTAGET Inc. as the publisher. Only an authorized representative should tick the official representative box in the [Creator Portal](https://creators.n8n.io/nodes).
- Disclose the ten supported social platforms and ReachSocial's role in normalizing data. Request n8n's review under its [single-service guidelines](https://docs.n8n.io/connect/create-nodes/build-your-node/reference/verification-guidelines/).
- Include the actual review evidence. Distinguish offline tests from authorized live calls.

## First template listing

- **Title** — Rank public Instagram profiles by followers and export a CSV with ReachSocial

- **Audience** — Social media managers and agencies preparing a competitor report.

- **Description** — Turn a list of public Instagram handles into a dated, sorted CSV. The workflow removes duplicate handles, generates a request key for each profile and uses ReachSocial's free allowance. It exports the handle, name, followers, following, post count, verification status, source URL and observation time. Keep previous snapshots to compare changes. The workflow runs manually and includes no external storage or messaging steps.

- **Setup** — Create a ReachSocial API key, import [the JSON](../workflows/instagram-competitor-tracker.json), edit the handles and select Header Auth in Get public profiles. Use Authorization as the name and Bearer followed by a space and your API key as the value. Run once and download the CSV. Free credits are limited. The template blocks purchased credits.

### Sample result for the listing

A weekly export shows Studio A going from 5,000 to 5,200 followers and Studio B going from 2,000 to 2,180. Studio A gained more followers, while Studio B grew faster at 9% versus 4%. These names and numbers are fictional. The template ranks one snapshot per run. Compare two exports using the [weekly guide](https://reachsocial.dev/publications/n8n-instagram-weekly-growth?utm_source=n8n&utm_campaign=template).

[Import the published workflow](https://github.com/INSTAGET-INC/n8n-nodes-reachsocial/releases/latest/download/instagram-competitor-tracker.json). For a first test, set one handle in Edit inputs. One successful lookup uses one free call. If the lookup times out, recover the saved key before running again.

## Release evidence for 0.4.0

The published [npm package](https://www.npmjs.com/package/n8n-nodes-reachsocial/v/0.4.0) matched the staged archive and passed the n8n community scanner.
[Release downloads](https://github.com/INSTAGET-INC/n8n-nodes-reachsocial/releases/tag/v0.4.0) and [provenance](https://search.sigstore.dev/?logIndex=4659261401) are public.

## Additional template candidates

Use the [recipe index](../library/README.md#recipes) for per-template descriptions, tags and call limits. Select the matching JSON and include its actual platform and task tags. Each template needs its own review. Confirm the native node is available to the target audience before submission.

| Template | Suggested tags | Reviewer check |
| --- | --- | --- |
| Brand monitor | social listening, sentiment, Reddit, Threads | Compare two snapshots for one product. Inspect mixed and unclassified samples. |
| Market mood | research, markets, sentiment, YouTube, Reddit, Threads | Confirm that thin coverage suppresses a combined score and that no trade is executed. |
| YouTube research | YouTube, comments, captions, content planning | Trace a question to its timestamp and check for unmatched questions. |
| Creator benchmark | creator research, analytics, reporting | Verify missing metrics stay null and accounts match. |
