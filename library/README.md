# ReachSocial workflow library

Version 0.8.0 adds TikTok Transcript (numeric video ID as text) and YouTube Chapters (11-character video ID). Select the operation when creating your key.

These 24 new metadata actions require matching server availability and a newly scoped key. Replace illustrative input values before execution. Pick one JSON file. Use **Import from File** in n8n, install **n8n-nodes-reachsocial 0.7.0** or later and select the same scoped ReachSocial credential on each ReachSocial node. [Create a key](https://reachsocial.dev/app?utm_source=github&utm_campaign=template#keys) for exactly the operations in the recipe. The five [HTTP workflows](../workflows/) work without this package.

Edit the sample values before running. Numeric IDs stay strings. Replace placeholders with your own public targets. A recipe reads one page per operation. Its **Build report** node returns JSON, and **Download JSON** saves a copy for review. Each workflow includes tags in the JSON and setup note. If your editor drops tags on import, use the listed names. Filter by platform or purpose.

All workflows run manually with paid credits disabled. Each successful operation can consume one free call. A failure stops the chain. Before restarting, recover an uncertain call using **Account → Recover Request** with the matching UUID from **Save key N**. Keep its exact input. Protect execution history and exported data. Review rights and remove personal information before sharing or using any samples for training.

## How to read sentiment

Use one unambiguous English name or ticker per run. For example, compare the same query for Bitcoin before and after an announcement. For tracking, copy the prior report's **snapshot** object into **previous** in Edit inputs. Use comparable time intervals. Each report samples current results, which may overlap earlier pages.

- Each mention must contain all query words. Identical normalized texts count once across sources. A small English dictionary identifies tone. A nearby “no”, “never” or “not” reverses a match. Mixed and unclassified records remain available for review. Sarcasm, ambiguous tickers and non-English comments can be misclassified.
- Each platform score is (positive − negative) / (positive + negative). The combined score averages platforms equally and needs at least three directional texts on each of two or more platforms. Missing scores stay null. A change requires an older snapshot of the same kind, query and eligible platforms. Opposing platform readings take priority over a shift of 0.30 or more. These thresholds are review heuristics.
- Inspect the excerpts and sources before acting. Market mood measures vocabulary in sampled posts. It does not predict prices, place trades or send alerts. For training, use the label queue, review ambiguous cases independently and keep human labels separate from the automatic labels.

## Recipes

| Workflow | Calls ≤ | Tags |
| --- | ---: | --- |
| [Compare market narratives across three platforms](recipes/market-mood.json) | 4 | reddit, threads, youtube, sentiment, markets, research |
| [Track brand sentiment and complaints](recipes/brand-monitor.json) | 3 | reddit, threads, sentiment, brand-monitoring, customer-feedback |
| [Compare feedback for two products](recipes/competitor-pulse.json) | 4 | reddit, threads, sentiment, competitors |
| [Prepare a sentiment review set](recipes/label-queue.json) | 2 | reddit, threads, sentiment, annotation, training |
| [Find a video and compare captions with audience questions](recipes/youtube-research.json) | 3 | youtube, content-research, transcript, questions |
| [Find a discussion and extract open questions](recipes/reddit-research.json) | 3 | reddit, research, questions |
| [Review comments on a leading Instagram post](recipes/instagram-response.json) | 3 | instagram, sentiment, creator-research |
| [Review reactions to a high-view TikTok](recipes/tiktok-response.json) | 3 | tiktok, sentiment, video-research |
| [Find a discussion starter on X](recipes/x-research.json) | 3 | x, creator-research, engagement |
| [Review a subreddit before participating](recipes/community-brief.json) | 4 | reddit, community, moderation |
| [Find topics shared by trend lists](recipes/topic-discovery.json) | 3 | bluesky, tiktok, twitch, trends, discovery |
| [Compare creator profiles across networks](recipes/creator-benchmark.json) | 5 | instagram, facebook, x, tiktok, youtube, benchmark, creator-research |
| [Compare YouTube suggestions with video titles](recipes/search-intent.json) | 3 | youtube, search, content-planning |

**[Compare market narratives across three platforms](recipes/market-mood.json)** — Compare bullish and bearish English terms by platform. Paste a previous snapshot to measure changes. Review evidence before interpreting a shift.

`reddit.search` → `reddit.comment_search` → `threads.search` → `youtube.search`

**[Track brand sentiment and complaints](recipes/brand-monitor.json)** — Compare mentions, complaints and praise with a previous snapshot. Review matched phrases alongside each sample.

`reddit.comment_search` → `threads.search` → `reddit.search`

**[Compare feedback for two products](recipes/competitor-pulse.json)** — Compare two separate samples using the same sources and labels. See coverage for each product.

`reddit.comment_search` → `threads.search` → `reddit.comment_search` → `threads.search`

**[Prepare a sentiment review set](recipes/label-queue.json)** — Deduplicate short excerpts, flag ambiguous language and leave human labels blank. Check permissions before reuse.

`reddit.comment_search` → `threads.search`

**[Find a video and compare captions with audience questions](recipes/youtube-research.json)** — Find the first matching video, collect questions and link each to a caption with overlapping words. Use a video with captions you may reuse.

`youtube.search` → `youtube.comments` → `youtube.transcript`

**[Find a discussion and extract open questions](recipes/reddit-research.json)** — Select the result with the most reported comments, fetch the post and collect questions from the first page.

`reddit.search` → `reddit.post` → `reddit.comments`

**[Review comments on a leading Instagram post](recipes/instagram-response.json)** — Choose the post with the most reported comments in the sample. Review complaints, praise and unanswered topics.

`instagram.feed` → `instagram.post` → `instagram.comments`

**[Review reactions to a high-view TikTok](recipes/tiktok-response.json)** — Find the most viewed video in a feed sample and compare reported engagement with the tone of sampled comments.

`tiktok.feed` → `tiktok.video` → `tiktok.comments`

**[Find a discussion starter on X](recipes/x-research.json)** — Resolve the author and inspect the most liked post in the feed sample.

`x.profile` → `x.feed` → `x.post`

**[Review a subreddit before participating](recipes/community-brief.json)** — Read rules alongside discussion topics and questions. No automatic posting.

`reddit.subreddit` → `reddit.subreddit_rules` → `reddit.subreddit_feed` → `reddit.subreddit_comments`

**[Find topics shared by trend lists](recipes/topic-discovery.json)** — Compare Bluesky topics, regional TikTok hashtags and Twitch games. See which normalized names occur on multiple platforms.

`bluesky.trending` → `tiktok.trending_hashtags` → `twitch.games`

**[Compare creator profiles across networks](recipes/creator-benchmark.json)** — Export comparable follower snapshots. Missing measurements stay null. Verify the accounts belong to the same creator.

`instagram.profile` → `facebook.profile` → `x.profile` → `tiktok.profile` → `youtube.channel`

**[Compare YouTube suggestions with video titles](recipes/search-intent.json)** — Which suggested phrases appear in the channel sample, in wider results or in neither?

`youtube.suggestions` → `youtube.search` → `youtube.channel_search`

## Single actions

### Facebook

| Workflow | Calls ≤ | Tags |
| --- | ---: | --- |
| [Facebook Profile](actions/facebook-profile.json) | 1 | facebook, profile, starter |

### Instagram

| Workflow | Calls ≤ | Tags |
| --- | ---: | --- |
| [Instagram Profile](actions/instagram-profile.json) | 1 | instagram, profile, starter |
| [Instagram Comments](actions/instagram-comments.json) | 1 | instagram, comments, starter |
| [Instagram Feed](actions/instagram-feed.json) | 1 | instagram, feed, starter |
| [Instagram Highlight](actions/instagram-highlight.json) | 1 | instagram, highlight, starter |
| [Instagram Post](actions/instagram-post.json) | 1 | instagram, post, starter |
| [Instagram Location](actions/instagram-location.json) | 1 | instagram, location, starter |
| [Instagram Reels by Audio](actions/instagram-reels-audio.json) | 1 | instagram, reels-audio, starter |

### Reddit

| Workflow | Calls ≤ | Tags |
| --- | ---: | --- |
| [Reddit Comments](actions/reddit-comments.json) | 1 | reddit, comments, starter |
| [Reddit Post](actions/reddit-post.json) | 1 | reddit, post, starter |
| [Reddit Search](actions/reddit-search.json) | 1 | reddit, search, starter |
| [Reddit Comment Search](actions/reddit-comment-search.json) | 1 | reddit, comment-search, starter |
| [Reddit Popular Posts](actions/reddit-popular.json) | 1 | reddit, popular, starter |
| [Reddit Community](actions/reddit-subreddit.json) | 1 | reddit, subreddit, starter |
| [Reddit Community Comments](actions/reddit-subreddit-comments.json) | 1 | reddit, subreddit-comments, starter |
| [Reddit Community Posts](actions/reddit-subreddit-feed.json) | 1 | reddit, subreddit-feed, starter |
| [Reddit Community Rules](actions/reddit-subreddit-rules.json) | 1 | reddit, subreddit-rules, starter |
| [Reddit Community Search](actions/reddit-subreddit-search.json) | 1 | reddit, subreddit-search, starter |
| [Reddit User Comments](actions/reddit-user-comments.json) | 1 | reddit, user-comments, starter |
| [Reddit User Posts](actions/reddit-user-posts.json) | 1 | reddit, user-posts, starter |

### TikTok

| Workflow | Calls ≤ | Tags |
| --- | ---: | --- |
| [TikTok Comments](actions/tiktok-comments.json) | 1 | tiktok, comments, starter |
| [TikTok Feed](actions/tiktok-feed.json) | 1 | tiktok, feed, starter |
| [TikTok Profile](actions/tiktok-profile.json) | 1 | tiktok, profile, starter |
| [TikTok Video](actions/tiktok-video.json) | 1 | tiktok, video, starter |
| [TikTok User Collections](actions/tiktok-collections.json) | 1 | tiktok, collections, starter |
| [TikTok Comment Replies](actions/tiktok-comment-replies.json) | 1 | tiktok, comment-replies, starter |
| [TikTok Hashtag Search](actions/tiktok-hashtag-search.json) | 1 | tiktok, hashtag-search, starter |
| [TikTok Video Search](actions/tiktok-search.json) | 1 | tiktok, search, starter |
| [TikTok Transcript](actions/tiktok-transcript.json) | 1 | tiktok, transcript, starter |
| [TikTok Trending Hashtags](actions/tiktok-trending-hashtags.json) | 1 | tiktok, trending-hashtags, starter |
| [TikTok Trending Videos](actions/tiktok-trending-videos.json) | 1 | tiktok, trending-videos, starter |
| [TikTok User Search](actions/tiktok-user-search.json) | 1 | tiktok, user-search, starter |

### X

| Workflow | Calls ≤ | Tags |
| --- | ---: | --- |
| [X Feed](actions/x-feed.json) | 1 | x, feed, starter |
| [X Post](actions/x-post.json) | 1 | x, post, starter |
| [X Profile](actions/x-profile.json) | 1 | x, profile, starter |

### YouTube

| Workflow | Calls ≤ | Tags |
| --- | ---: | --- |
| [YouTube Channel](actions/youtube-channel.json) | 1 | youtube, channel, starter |
| [YouTube Feed](actions/youtube-feed.json) | 1 | youtube, feed, starter |
| [YouTube Transcript](actions/youtube-transcript.json) | 1 | youtube, transcript, starter |
| [YouTube Video](actions/youtube-video.json) | 1 | youtube, video, starter |
| [YouTube Channel Video Search](actions/youtube-channel-search.json) | 1 | youtube, channel-search, starter |
| [YouTube Chapters](actions/youtube-chapters.json) | 1 | youtube, chapters, starter |
| [YouTube Video Comments](actions/youtube-comments.json) | 1 | youtube, comments, starter |
| [YouTube Hashtag Videos](actions/youtube-hashtag.json) | 1 | youtube, hashtag, starter |
| [YouTube Channel Playlists](actions/youtube-playlists.json) | 1 | youtube, playlists, starter |
| [YouTube Video Search](actions/youtube-search.json) | 1 | youtube, search, starter |
| [YouTube Search Suggestions](actions/youtube-suggestions.json) | 1 | youtube, suggestions, starter |

### Bluesky

| Workflow | Calls ≤ | Tags |
| --- | ---: | --- |
| [Bluesky User Posts](actions/bluesky-feed.json) | 1 | bluesky, feed, starter |
| [Bluesky Profile](actions/bluesky-profile.json) | 1 | bluesky, profile, starter |
| [Bluesky Trending Topics](actions/bluesky-trending.json) | 1 | bluesky, trending, starter |
| [Bluesky User Search](actions/bluesky-user-search.json) | 1 | bluesky, user-search, starter |

### Crossref

| Workflow | Calls ≤ | Tags |
| --- | ---: | --- |
| [Crossref Publications by Affiliation](actions/crossref-affiliation-works.json) | 1 | crossref, affiliation-works, starter |
| [Crossref Publications by Author](actions/crossref-author-works.json) | 1 | crossref, author-works, starter |
| [Crossref Book Search](actions/crossref-books.json) | 1 | crossref, books, starter |
| [Crossref Conference Paper Search](actions/crossref-conference-papers.json) | 1 | crossref, conference-papers, starter |
| [Crossref Dataset Search](actions/crossref-datasets.json) | 1 | crossref, datasets, starter |
| [Crossref Journal Article Search](actions/crossref-journal-articles.json) | 1 | crossref, journal-articles, starter |
| [Crossref Journal Publications](actions/crossref-journal-works.json) | 1 | crossref, journal-works, starter |
| [Crossref Journal Search](actions/crossref-journals.json) | 1 | crossref, journals, starter |
| [Crossref Publisher Search](actions/crossref-publishers.json) | 1 | crossref, publishers, starter |
| [Crossref Research Search](actions/crossref-search.json) | 1 | crossref, search, starter |

### OpenAlex

| Workflow | Calls ≤ | Tags |
| --- | ---: | --- |
| [OpenAlex Research Funder Search](actions/openalex-funders.json) | 1 | openalex, funders, starter |
| [OpenAlex Institution Search](actions/openalex-institutions.json) | 1 | openalex, institutions, starter |
| [OpenAlex Publication Counts by Year](actions/openalex-publication-trend.json) | 1 | openalex, publication-trend, starter |
| [OpenAlex Publisher Search](actions/openalex-publishers.json) | 1 | openalex, publishers, starter |
| [OpenAlex Publication Source Search](actions/openalex-sources.json) | 1 | openalex, sources, starter |
| [OpenAlex Topic Search](actions/openalex-topics.json) | 1 | openalex, topics, starter |
| [OpenAlex Paper Search](actions/openalex-works.json) | 1 | openalex, works, starter |

### Pinterest

| Workflow | Calls ≤ | Tags |
| --- | ---: | --- |
| [Pinterest Pin](actions/pinterest-pin.json) | 1 | pinterest, pin, starter |
| [Pinterest Profile](actions/pinterest-profile.json) | 1 | pinterest, profile, starter |
| [Pinterest User Boards](actions/pinterest-user-boards.json) | 1 | pinterest, user-boards, starter |

### Threads

| Workflow | Calls ≤ | Tags |
| --- | ---: | --- |
| [Threads User Posts](actions/threads-feed.json) | 1 | threads, feed, starter |
| [Threads User Media](actions/threads-media.json) | 1 | threads, media, starter |
| [Threads Post](actions/threads-post.json) | 1 | threads, post, starter |
| [Threads Profile](actions/threads-profile.json) | 1 | threads, profile, starter |
| [Threads Post Search](actions/threads-search.json) | 1 | threads, search, starter |

### Twitch

| Workflow | Calls ≤ | Tags |
| --- | ---: | --- |
| [Twitch Channel Clips](actions/twitch-clips.json) | 1 | twitch, clips, starter |
| [Twitch Games](actions/twitch-games.json) | 1 | twitch, games, starter |
| [Twitch Profile](actions/twitch-profile.json) | 1 | twitch, profile, starter |
| [Twitch Team](actions/twitch-team.json) | 1 | twitch, team, starter |
| [Twitch Channel Videos](actions/twitch-videos.json) | 1 | twitch, videos, starter |

### Wikidata

| Workflow | Calls ≤ | Tags |
| --- | ---: | --- |
| [Wikidata Entity Search](actions/wikidata-search.json) | 1 | wikidata, search, starter |
| [Wikidata Social Account Identifiers](actions/wikidata-social-ids.json) | 1 | wikidata, social-ids, starter |

### Wikipedia

| Workflow | Calls ≤ | Tags |
| --- | ---: | --- |
| [English Wikipedia Daily Article Views](actions/wikipedia-article-views.json) | 1 | wikipedia, article-views, starter |
| [English Wikipedia Pageviews by Country](actions/wikipedia-countries.json) | 1 | wikipedia, countries, starter |
| [English Wikipedia Daily Unique Devices](actions/wikipedia-devices.json) | 1 | wikipedia, devices, starter |
| [English Wikipedia Most Viewed Pages](actions/wikipedia-top.json) | 1 | wikipedia, top, starter |
| [English Wikipedia Daily Pageviews](actions/wikipedia-views.json) | 1 | wikipedia, views, starter |
