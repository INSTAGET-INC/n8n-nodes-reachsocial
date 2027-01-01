const market = ['reddit.search', 'reddit.comment_search', 'threads.search', 'youtube.search'];
const discussion = ['reddit.comment_search', 'threads.search'];
const recipes = [
	[
		'market-mood',
		'Compare market narratives across three platforms',
		market,
		{ query: 'bitcoin', previous: null },
		['sentiment', 'markets', 'research'],
		'Compare bullish and bearish English terms by platform. Paste a previous snapshot to measure changes. Review evidence before interpreting a shift.',
		'market',
	],
	[
		'brand-monitor',
		'Track brand sentiment and complaints',
		[...discussion, 'reddit.search'],
		{ query: 'Notion', previous: null },
		['sentiment', 'brand-monitoring', 'customer-feedback'],
		'Compare mentions, complaints and praise with a previous snapshot. Review matched phrases alongside each sample.',
		'brand',
	],
	[
		'competitor-pulse',
		'Compare feedback for two products',
		['reddit.comment_search', 'threads.search', 'reddit.comment_search', 'threads.search'],
		{ first: 'Notion', second: 'Obsidian' },
		['sentiment', 'competitors'],
		'Compare two separate samples using the same sources and labels. See coverage for each product.',
		'compare',
	],
	[
		'label-queue',
		'Prepare a sentiment review set',
		discussion,
		{ query: 'electric cars' },
		['sentiment', 'annotation', 'training'],
		'Deduplicate short excerpts, flag ambiguous language and leave human labels blank. Check permissions before reuse.',
		'labels',
	],
	[
		'youtube-research',
		'Find a video and compare captions with audience questions',
		['youtube.search', 'youtube.comments', 'youtube.transcript'],
		{ query: 'solar energy' },
		['content-research', 'transcript', 'questions'],
		'Find the first matching video, collect questions and link each to a caption with overlapping words. Use a video with captions you may reuse.',
		'video',
	],
	[
		'reddit-research',
		'Find a discussion and extract open questions',
		['reddit.search', 'reddit.post', 'reddit.comments'],
		{ query: 'workflow automation' },
		['research', 'questions'],
		'Select the result with the most reported comments, fetch the post and collect questions from the first page.',
		'thread',
	],
	[
		'instagram-response',
		'Review comments on a leading Instagram post',
		['instagram.feed', 'instagram.post', 'instagram.comments'],
		{ url: 'https://www.instagram.com/instagram/' },
		['sentiment', 'creator-research'],
		'Choose the post with the most reported comments in the sample. Review complaints, praise and unanswered topics.',
		'instagram',
	],
	[
		'tiktok-response',
		'Review reactions to a high-view TikTok',
		['tiktok.feed', 'tiktok.video', 'tiktok.comments'],
		{ url: 'https://www.tiktok.com/@tiktok' },
		['sentiment', 'video-research'],
		'Find the most viewed video in a feed sample and compare reported engagement with the tone of sampled comments.',
		'tiktok',
	],
	[
		'x-research',
		'Find a discussion starter on X',
		['x.profile', 'x.feed', 'x.post'],
		{ url: 'https://x.com/NASA' },
		['creator-research', 'engagement'],
		'Resolve the author and inspect the most liked post in the feed sample.',
		'x',
	],
	[
		'community-brief',
		'Review a subreddit before participating',
		[
			'reddit.subreddit',
			'reddit.subreddit_rules',
			'reddit.subreddit_feed',
			'reddit.subreddit_comments',
		],
		{ community: 'space' },
		['community', 'moderation'],
		'Read rules alongside discussion topics and questions. No automatic posting.',
		'community',
	],
	[
		'topic-discovery',
		'Find topics shared by trend lists',
		['bluesky.trending', 'tiktok.trending_hashtags', 'twitch.games'],
		{ country: 'US' },
		['trends', 'discovery'],
		'Compare Bluesky topics, regional TikTok hashtags and Twitch games. See which normalized names occur on multiple platforms.',
		'trends',
	],
	[
		'creator-benchmark',
		'Compare creator profiles across networks',
		['instagram.profile', 'facebook.profile', 'x.profile', 'tiktok.profile', 'youtube.channel'],
		{
			instagram: 'https://www.instagram.com/nasa/',
			facebook: 'https://www.facebook.com/NASA/',
			x: 'https://x.com/NASA',
			tiktok: 'https://www.tiktok.com/@nasa',
			youtube: 'https://www.youtube.com/@NASA',
		},
		['benchmark', 'creator-research'],
		'Export comparable follower snapshots. Missing measurements stay null. Verify the accounts belong to the same creator.',
		'benchmark',
	],
	[
		'search-intent',
		'Compare YouTube suggestions with video titles',
		['youtube.suggestions', 'youtube.search', 'youtube.channel_search'],
		{ query: 'javascript', channel: 'UC_x5XG1OV2P6uZZ5FSM9Ttw' },
		['search', 'content-planning'],
		'Which suggested phrases appear in the channel sample, in wider results or in neither?',
		'intent',
	],
];
function prepare(kind, i, c, last) {
	if (i && (last?.status !== 'success' || !last.data))
		throw new Error('Stop and recover the preceding request using its saved key.');
	const data = last?.data;
	const query = kind === 'compare' ? (i < 2 ? c.first : c.second) : c.query;
	if (query !== undefined && !/[\p{L}\p{N}]/u.test(query)) throw new Error('Enter a subject.');
	if (
		kind === 'compare' &&
		(!c.first.trim() ||
			!c.second.trim() ||
			c.first.trim().toLowerCase() === c.second.trim().toLowerCase())
	)
		throw new Error('Enter two different products.');
	let input;
	if (kind === 'video' && i) {
		if (i === 1) {
			const video = data.items?.find((x) => /^[\w-]{11}$/.test(x.platform_id))?.platform_id;
			if (!video) throw new Error('No usable video ID.');
			input = { video };
		} else input = { url: 'https://www.youtube.com/watch?v=' + $('Prepare 2').first().json.video };
	} else if (['instagram', 'tiktok', 'thread', 'x'].includes(kind)) {
		const pick = kind === 'x' ? 2 : 1;
		if (i === pick) {
			const metric = { instagram: 'comments', thread: 'comments', tiktok: 'views', x: 'likes' }[
				kind
			];
			const patterns = {
				instagram: /^https:\/\/(?:www\.)?instagram\.com\/(?:p|reel)\/[\w-]+\/?$/,
				tiktok: /^https:\/\/(?:www\.)?tiktok\.com\/@[\w.]+\/video\/\d+\/?$/,
				thread:
					/^https:\/\/(?:www\.)?reddit\.com\/(?:r\/\w+\/)?comments\/[a-z0-9]+(?:\/[\w-]*)?\/?$/i,
				x: /^https:\/\/(?:www\.)?x\.com\/\w+\/status\/\d+\/?$/,
			};
			const candidates = data.items.filter(
				(row) => patterns[kind].test(row.canonical_url) && Number.isFinite(row.metrics?.[metric]),
			);
			const top = candidates.sort((a, b) => b.metrics[metric] - a.metrics[metric])[0];
			if (!top) throw new Error('No matching public item with a measured ' + metric + ' count.');
			input = { url: top.canonical_url };
		} else if (i > pick) input = { url: $('Prepare 2').first().json.url };
		else input = kind === 'thread' ? { query } : { url: c.url };
	} else if (kind === 'community') input = { community: c.community };
	else if (kind === 'trends') input = i === 1 ? { country: c.country } : {};
	else if (kind === 'benchmark')
		input = { url: c[['instagram', 'facebook', 'x', 'tiktok', 'youtube'][i]] };
	else if (kind === 'intent' && i === 2) input = { query, channel: c.channel };
	else input = { query };
	return [{ json: input }];
}
function analyse(kind, c, responses, ops, tags) {
	if (responses.some((r) => r?.status !== 'success' || !r.data))
		throw new Error('Stop and recover the original request using the saved key.');
	const data = responses.map((r) => r.data);
	const at = new Date().toISOString();
	const result = { at, tags, sources: ops };
	const questions = (rows) =>
		[...new Set(rows.map((x) => x.text?.trim()).filter((x) => x?.includes('?')))].slice(0, 20);
	if (kind === 'video') {
		const segments = data[2].transcript.segments;
		const words = (s) => new Set(s.toLowerCase().match(/[\p{L}\p{N}]{4,}/gu) || []);
		result.video = data[2].transcript.canonical_url;
		result.questions = questions(data[1].items).map((question) => {
			const q = words(question);
			let best = 0,
				seconds = null;
			for (const seg of segments) {
				const score = [...words(seg.text)].filter((w) => q.has(w)).length;
				if (score > best) {
					best = score;
					seconds = Math.floor(seg.start_ms / 1000);
				}
			}
			return {
				question,
				shared_terms: best,
				review_at: seconds === null ? null : result.video + '&t=' + seconds + 's',
			};
		});
	} else if (kind === 'thread' || kind === 'x') {
		result.post = data[kind === 'x' ? 2 : 1].item;
		if (kind === 'thread') result.questions = questions(data[2].comments);
		else result.author = data[0].profile.handle;
	} else if (kind === 'community') {
		result.community = c.community;
		result.rules = data[1].items.map((x) => x.text);
		result.posts = data[2].items;
		result.questions = questions(data[3].items);
	} else if (kind === 'benchmark') {
		result.profiles = data.map(({ profile }, i) => ({
			source: ops[i],
			handle: profile.handle,
			url: profile.canonical_url,
			followers: profile.counts?.followers ?? null,
		}));
	} else if (kind === 'intent') {
		result.phrases = data[0].items.map(({ text }) => {
			const count = (page) =>
				page.items.filter((x) => x.title.toLowerCase().includes(text.toLowerCase())).length;
			return { text, global_sample: count(data[1]), channel_sample: count(data[2]) };
		});
	} else if (kind === 'trends') {
		const groups = new Map();
		data.forEach((page, i) => {
			for (const row of page.items) {
				const topic = (row.text || row.title || '')
					.normalize('NFKC')
					.toLowerCase()
					.replace(/[^\p{L}\p{N}]/gu, '');
				if (!topic) continue;
				if (!groups.has(topic)) groups.set(topic, new Set());
				groups.get(topic).add(ops[i]);
			}
		});
		result.country = c.country;
		result.topics = Array.from(groups, ([topic, sources]) => ({
			topic,
			sources: [...sources],
		})).sort((a, b) => b.sources.length - a.sources.length);
	} else {
		const market = kind === 'market';
		const positive = new Set(
			(market
				? 'bullish breakout rally upside outperform accumulation'
				: 'great love excellent happy useful reliable fast recommend helpful smooth'
			).split(' '),
		);
		const negative = new Set(
			(market
				? 'bearish crash selloff downside underperform dump liquidation'
				: 'hate broken disappointed terrible slow expensive outage refund unreliable frustrating'
			).split(' '),
		);
		const tokens = (s) =>
			s
				.normalize('NFKC')
				.toLowerCase()
				.match(/[\p{L}\p{N}]+/gu) || [];
		function measure(query, pages, sources) {
			const seen = new Set(),
				samples = [],
				platforms = new Map();
			const terms = tokens(query);
			let duplicates = 0,
				excluded = 0;
			pages.forEach((rows, i) => {
				const source = sources[i],
					platform = source.split('.')[0];
				if (!platforms.has(platform))
					platforms.set(platform, {
						platform,
						positive: 0,
						negative: 0,
						mixed: 0,
						unclassified: 0,
					});
				for (const row of rows) {
					const text = [row.title, row.text].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
					const words = tokens(text);
					if (!words.length || !terms.every((term) => words.includes(term))) {
						excluded++;
						continue;
					}
					const key = words.join(' ');
					if (seen.has(key)) {
						duplicates++;
						continue;
					}
					seen.add(key);
					const matches = [];
					let pos = false,
						neg = false;
					words.forEach((word, j) => {
						if (!positive.has(word) && !negative.has(word)) return;
						const flip = words
							.slice(Math.max(0, j - 2), j)
							.some((x) => ['not', 'never', 'no'].includes(x));
						if (positive.has(word) !== flip) pos = true;
						else neg = true;
						matches.push((flip ? 'negated ' : '') + word);
					});
					const label = pos && neg ? 'mixed' : pos ? 'positive' : neg ? 'negative' : 'unclassified';
					platforms.get(platform)[label]++;
					samples.push({
						source,
						reference: row.canonical_url || row.platform_id || null,
						excerpt: text.slice(0, 320),
						matches,
						label,
						...(kind === 'labels' ? { human_label: null, notes: '' } : {}),
					});
				}
			});
			const breakdown = Array.from(platforms.values(), (r) => {
				const directional = r.positive + r.negative;
				return {
					...r,
					directional,
					score: directional ? (r.positive - r.negative) / directional : null,
				};
			});
			const eligible = breakdown.filter((r) => r.directional >= 3);
			const score =
				eligible.length >= 2 ? eligible.reduce((s, r) => s + r.score, 0) / eligible.length : null;
			return { query, duplicates, excluded, breakdown, score, samples };
		}
		if (kind === 'compare') {
			result.products = [
				measure(
					c.first,
					data.slice(0, 2).map((x) => x.items),
					ops.slice(0, 2),
				),
				measure(
					c.second,
					data.slice(2).map((x) => x.items),
					ops.slice(2),
				),
			];
		} else if (kind === 'instagram' || kind === 'tiktok') {
			result.post = data[1].item.canonical_url;
			result.engagement = data[1].item.metrics;
			result.reactions = measure('', [data[2].comments], [ops[2]]);
			result.questions = questions(data[2].comments);
		} else {
			const m = measure(
				c.query,
				data.map((x) => x.items),
				ops,
			);
			result.review = m;
			if (kind !== 'labels') {
				const coverage = m.breakdown
					.filter((r) => r.directional >= 3)
					.map((r) => r.platform)
					.sort()
					.join(',');
				result.snapshot = { at, kind, query: c.query, coverage, score: m.score };
				const prev = c.previous;
				const comparable =
					prev &&
					prev.kind === kind &&
					prev.query === c.query &&
					coverage === prev.coverage &&
					Date.parse(prev.at) < Date.parse(at) &&
					Number.isFinite(prev.score) &&
					Math.abs(prev.score) <= 1 &&
					m.score !== null;
				result.change = comparable ? m.score - prev.score : null;
				const disagreement =
					m.breakdown.some((r) => r.directional >= 3 && r.score > 0) &&
					m.breakdown.some((r) => r.directional >= 3 && r.score < 0);
				result.review_flag =
					m.score === null
						? 'insufficient coverage'
						: disagreement
							? 'platforms disagree'
							: result.change === null
								? 'baseline needed'
								: Math.abs(result.change) >= 0.3
									? 'review shift'
									: 'small change';
			}
		}
	}
	return [{ json: result }];
}
module.exports = { recipes, prepare, analyse };
