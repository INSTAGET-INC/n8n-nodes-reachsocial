export interface FirstPage {
	id: string;
	title: string;
	platform: string;
	fields: Array<{ name: string; label: string; pattern: string }>;
}

export const firstPages: FirstPage[] = [
	{
		id: 'bluesky.feed',
		title: 'Bluesky User Posts',
		platform: 'Bluesky',
		fields: [
			{
				name: 'handle',
				label: 'Public account handle without @',
				pattern: '[A-Za-z0-9_][A-Za-z0-9_.-]{0,99}',
			},
		],
	},
	{
		id: 'bluesky.profile',
		title: 'Bluesky Profile',
		platform: 'Bluesky',
		fields: [
			{
				name: 'handle',
				label: 'Public account handle without @',
				pattern: '[A-Za-z0-9_][A-Za-z0-9_.-]{0,99}',
			},
		],
	},
	{ id: 'bluesky.trending', title: 'Bluesky Trending Topics', platform: 'Bluesky', fields: [] },
	{
		id: 'bluesky.user_search',
		title: 'Bluesky User Search',
		platform: 'Bluesky',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,160}' }],
	},
	{
		id: 'crossref.affiliation_works',
		title: 'Crossref Publications by Affiliation',
		platform: 'Crossref',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,100}' }],
	},
	{
		id: 'crossref.author_works',
		title: 'Crossref Publications by Author',
		platform: 'Crossref',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,100}' }],
	},
	{
		id: 'crossref.books',
		title: 'Crossref Book Search',
		platform: 'Crossref',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,100}' }],
	},
	{
		id: 'crossref.conference_papers',
		title: 'Crossref Conference Paper Search',
		platform: 'Crossref',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,100}' }],
	},
	{
		id: 'crossref.datasets',
		title: 'Crossref Dataset Search',
		platform: 'Crossref',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,100}' }],
	},
	{
		id: 'crossref.journal_articles',
		title: 'Crossref Journal Article Search',
		platform: 'Crossref',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,100}' }],
	},
	{
		id: 'crossref.journal_works',
		title: 'Crossref Journal Publications',
		platform: 'Crossref',
		fields: [{ name: 'issn', label: 'Journal ISSN', pattern: '[0-9]{4}-[0-9]{3}[0-9X]' }],
	},
	{
		id: 'crossref.journals',
		title: 'Crossref Journal Search',
		platform: 'Crossref',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,100}' }],
	},
	{
		id: 'crossref.publishers',
		title: 'Crossref Publisher Search',
		platform: 'Crossref',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,100}' }],
	},
	{
		id: 'crossref.search',
		title: 'Crossref Research Search',
		platform: 'Crossref',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,100}' }],
	},
	{
		id: 'instagram.location',
		title: 'Instagram Location',
		platform: 'Instagram',
		fields: [
			{ name: 'id', label: 'Instagram location or Facebook Places ID', pattern: '[0-9]{1,32}' },
		],
	},
	{
		id: 'instagram.reels_audio',
		title: 'Instagram Reels by Audio',
		platform: 'Instagram',
		fields: [{ name: 'id', label: 'Instagram audio ID', pattern: '[0-9]{1,32}' }],
	},
	{
		id: 'openalex.funders',
		title: 'OpenAlex Research Funder Search',
		platform: 'OpenAlex',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,100}' }],
	},
	{
		id: 'openalex.institutions',
		title: 'OpenAlex Institution Search',
		platform: 'OpenAlex',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,100}' }],
	},
	{
		id: 'openalex.publication_trend',
		title: 'OpenAlex Publication Counts by Year',
		platform: 'OpenAlex',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,100}' }],
	},
	{
		id: 'openalex.publishers',
		title: 'OpenAlex Publisher Search',
		platform: 'OpenAlex',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,100}' }],
	},
	{
		id: 'openalex.sources',
		title: 'OpenAlex Publication Source Search',
		platform: 'OpenAlex',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,100}' }],
	},
	{
		id: 'openalex.topics',
		title: 'OpenAlex Topic Search',
		platform: 'OpenAlex',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,100}' }],
	},
	{
		id: 'openalex.works',
		title: 'OpenAlex Paper Search',
		platform: 'OpenAlex',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,100}' }],
	},
	{
		id: 'pinterest.pin',
		title: 'Pinterest Pin',
		platform: 'Pinterest',
		fields: [{ name: 'id', label: 'Pin ID', pattern: '[0-9]{1,32}' }],
	},
	{
		id: 'pinterest.profile',
		title: 'Pinterest Profile',
		platform: 'Pinterest',
		fields: [
			{
				name: 'handle',
				label: 'Public account handle without @',
				pattern: '[A-Za-z0-9_][A-Za-z0-9_.-]{0,99}',
			},
		],
	},
	{
		id: 'pinterest.user_boards',
		title: 'Pinterest User Boards',
		platform: 'Pinterest',
		fields: [
			{
				name: 'handle',
				label: 'Public account handle without @',
				pattern: '[A-Za-z0-9_][A-Za-z0-9_.-]{0,99}',
			},
		],
	},
	{
		id: 'reddit.comment_search',
		title: 'Reddit Comment Search',
		platform: 'Reddit',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,160}' }],
	},
	{ id: 'reddit.popular', title: 'Reddit Popular Posts', platform: 'Reddit', fields: [] },
	{
		id: 'reddit.subreddit',
		title: 'Reddit Community',
		platform: 'Reddit',
		fields: [
			{ name: 'community', label: 'Community name without r/', pattern: '[A-Za-z0-9_]{1,32}' },
		],
	},
	{
		id: 'reddit.subreddit_comments',
		title: 'Reddit Community Comments',
		platform: 'Reddit',
		fields: [
			{ name: 'community', label: 'Community name without r/', pattern: '[A-Za-z0-9_]{1,32}' },
		],
	},
	{
		id: 'reddit.subreddit_feed',
		title: 'Reddit Community Posts',
		platform: 'Reddit',
		fields: [
			{ name: 'community', label: 'Community name without r/', pattern: '[A-Za-z0-9_]{1,32}' },
		],
	},
	{
		id: 'reddit.subreddit_rules',
		title: 'Reddit Community Rules',
		platform: 'Reddit',
		fields: [
			{ name: 'community', label: 'Community name without r/', pattern: '[A-Za-z0-9_]{1,32}' },
		],
	},
	{
		id: 'reddit.subreddit_search',
		title: 'Reddit Community Search',
		platform: 'Reddit',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,160}' }],
	},
	{
		id: 'reddit.user_comments',
		title: 'Reddit User Comments',
		platform: 'Reddit',
		fields: [
			{
				name: 'handle',
				label: 'Public account handle without @',
				pattern: '[A-Za-z0-9_][A-Za-z0-9_.-]{0,99}',
			},
		],
	},
	{
		id: 'reddit.user_posts',
		title: 'Reddit User Posts',
		platform: 'Reddit',
		fields: [
			{
				name: 'handle',
				label: 'Public account handle without @',
				pattern: '[A-Za-z0-9_][A-Za-z0-9_.-]{0,99}',
			},
		],
	},
	{
		id: 'threads.feed',
		title: 'Threads User Posts',
		platform: 'Threads',
		fields: [
			{
				name: 'handle',
				label: 'Public account handle without @',
				pattern: '[A-Za-z0-9_][A-Za-z0-9_.-]{0,99}',
			},
		],
	},
	{
		id: 'threads.media',
		title: 'Threads User Media',
		platform: 'Threads',
		fields: [
			{
				name: 'handle',
				label: 'Public account handle without @',
				pattern: '[A-Za-z0-9_][A-Za-z0-9_.-]{0,99}',
			},
		],
	},
	{
		id: 'threads.post',
		title: 'Threads Post',
		platform: 'Threads',
		fields: [
			{
				name: 'handle',
				label: 'Public account handle without @',
				pattern: '[A-Za-z0-9_][A-Za-z0-9_.-]{0,99}',
			},
			{ name: 'code', label: 'Threads post code', pattern: '[A-Za-z0-9_-]{1,128}' },
		],
	},
	{
		id: 'threads.profile',
		title: 'Threads Profile',
		platform: 'Threads',
		fields: [
			{
				name: 'handle',
				label: 'Public account handle without @',
				pattern: '[A-Za-z0-9_][A-Za-z0-9_.-]{0,99}',
			},
		],
	},
	{
		id: 'threads.search',
		title: 'Threads Post Search',
		platform: 'Threads',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,160}' }],
	},
	{
		id: 'tiktok.collections',
		title: 'TikTok User Collections',
		platform: 'TikTok',
		fields: [{ name: 'id', label: 'Numeric TikTok user ID', pattern: '[0-9]{1,32}' }],
	},
	{
		id: 'tiktok.comment_replies',
		title: 'TikTok Comment Replies',
		platform: 'TikTok',
		fields: [
			{ name: 'id', label: 'TikTok video ID', pattern: '[0-9]{1,32}' },
			{ name: 'comment', label: 'Parent comment ID', pattern: '[0-9]{1,32}' },
		],
	},
	{
		id: 'tiktok.hashtag_search',
		title: 'TikTok Hashtag Search',
		platform: 'TikTok',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,160}' }],
	},
	{
		id: 'tiktok.search',
		title: 'TikTok Video Search',
		platform: 'TikTok',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,160}' }],
	},
	{
		id: 'tiktok.transcript',
		title: 'TikTok Transcript',
		platform: 'TikTok',
		fields: [{ name: 'id', label: 'Numeric TikTok video ID', pattern: '[0-9]{1,32}' }],
	},
	{
		id: 'tiktok.trending_hashtags',
		title: 'TikTok Trending Hashtags',
		platform: 'TikTok',
		fields: [{ name: 'country', label: 'Two-letter uppercase country code', pattern: '[A-Z]{2}' }],
	},
	{
		id: 'tiktok.trending_videos',
		title: 'TikTok Trending Videos',
		platform: 'TikTok',
		fields: [{ name: 'country', label: 'Two-letter uppercase country code', pattern: '[A-Z]{2}' }],
	},
	{
		id: 'tiktok.user_search',
		title: 'TikTok User Search',
		platform: 'TikTok',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,160}' }],
	},
	{
		id: 'twitch.clips',
		title: 'Twitch Channel Clips',
		platform: 'Twitch',
		fields: [
			{
				name: 'handle',
				label: 'Public account handle without @',
				pattern: '[A-Za-z0-9_][A-Za-z0-9_.-]{0,99}',
			},
		],
	},
	{ id: 'twitch.games', title: 'Twitch Games', platform: 'Twitch', fields: [] },
	{
		id: 'twitch.profile',
		title: 'Twitch Profile',
		platform: 'Twitch',
		fields: [
			{
				name: 'handle',
				label: 'Public account handle without @',
				pattern: '[A-Za-z0-9_][A-Za-z0-9_.-]{0,99}',
			},
		],
	},
	{
		id: 'twitch.team',
		title: 'Twitch Team',
		platform: 'Twitch',
		fields: [{ name: 'slug', label: 'Public team slug', pattern: '[A-Za-z0-9_-]{1,120}' }],
	},
	{
		id: 'twitch.videos',
		title: 'Twitch Channel Videos',
		platform: 'Twitch',
		fields: [
			{
				name: 'handle',
				label: 'Public account handle without @',
				pattern: '[A-Za-z0-9_][A-Za-z0-9_.-]{0,99}',
			},
		],
	},
	{
		id: 'wikidata.search',
		title: 'Wikidata Entity Search',
		platform: 'Wikidata',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,100}' }],
	},
	{
		id: 'wikidata.social_ids',
		title: 'Wikidata Social Account Identifiers',
		platform: 'Wikidata',
		fields: [{ name: 'entity', label: 'Wikidata item ID', pattern: 'Q[1-9][0-9]{0,10}' }],
	},
	{
		id: 'wikipedia.article_views',
		title: 'English Wikipedia Daily Article Views',
		platform: 'Wikipedia',
		fields: [
			{
				name: 'article',
				label: 'English Wikipedia page title',
				pattern: "[A-Za-z0-9][A-Za-z0-9_ ()'-]{0,99}",
			},
			{
				name: 'month',
				label: 'UTC month (YYYYMM)',
				pattern: '(?:201[5-9]|20[2-9][0-9])(?:0[1-9]|1[012])',
			},
		],
	},
	{
		id: 'wikipedia.countries',
		title: 'English Wikipedia Pageviews by Country',
		platform: 'Wikipedia',
		fields: [
			{
				name: 'month',
				label: 'UTC month (YYYYMM)',
				pattern: '(?:201[5-9]|20[2-9][0-9])(?:0[1-9]|1[012])',
			},
		],
	},
	{
		id: 'wikipedia.devices',
		title: 'English Wikipedia Daily Unique Devices',
		platform: 'Wikipedia',
		fields: [
			{
				name: 'month',
				label: 'UTC month (YYYYMM)',
				pattern: '(?:201[5-9]|20[2-9][0-9])(?:0[1-9]|1[012])',
			},
		],
	},
	{
		id: 'wikipedia.top',
		title: 'English Wikipedia Most Viewed Pages',
		platform: 'Wikipedia',
		fields: [
			{
				name: 'month',
				label: 'UTC month (YYYYMM)',
				pattern: '(?:201[5-9]|20[2-9][0-9])(?:0[1-9]|1[012])',
			},
		],
	},
	{
		id: 'wikipedia.views',
		title: 'English Wikipedia Daily Pageviews',
		platform: 'Wikipedia',
		fields: [
			{
				name: 'month',
				label: 'UTC month (YYYYMM)',
				pattern: '(?:201[5-9]|20[2-9][0-9])(?:0[1-9]|1[012])',
			},
		],
	},
	{
		id: 'youtube.channel_search',
		title: 'YouTube Channel Video Search',
		platform: 'YouTube',
		fields: [
			{
				name: 'channel',
				label: 'YouTube channel ID starting with UC',
				pattern: 'UC[A-Za-z0-9_-]{22}',
			},
			{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,160}' },
		],
	},
	{
		id: 'youtube.chapters',
		title: 'YouTube Chapters',
		platform: 'YouTube',
		fields: [{ name: 'video', label: 'YouTube video ID', pattern: '[A-Za-z0-9_-]{11}' }],
	},
	{
		id: 'youtube.comments',
		title: 'YouTube Video Comments',
		platform: 'YouTube',
		fields: [{ name: 'video', label: 'YouTube video ID', pattern: '[A-Za-z0-9_-]{11}' }],
	},
	{
		id: 'youtube.hashtag',
		title: 'YouTube Hashtag Videos',
		platform: 'YouTube',
		fields: [{ name: 'tag', label: 'Hashtag without #', pattern: '[\\w-]{1,100}' }],
	},
	{
		id: 'youtube.playlists',
		title: 'YouTube Channel Playlists',
		platform: 'YouTube',
		fields: [
			{
				name: 'channel',
				label: 'YouTube channel ID starting with UC',
				pattern: 'UC[A-Za-z0-9_-]{22}',
			},
		],
	},
	{
		id: 'youtube.search',
		title: 'YouTube Video Search',
		platform: 'YouTube',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,160}' }],
	},
	{
		id: 'youtube.suggestions',
		title: 'YouTube Search Suggestions',
		platform: 'YouTube',
		fields: [{ name: 'query', label: 'Search text', pattern: '[^\\x00-\\x1f\\x7f]{1,160}' }],
	},
];
