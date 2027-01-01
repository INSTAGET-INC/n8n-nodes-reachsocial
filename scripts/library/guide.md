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
