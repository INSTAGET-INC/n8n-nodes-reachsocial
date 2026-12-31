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
	{
		id: 'bluesky.user_search',
		title: 'Bluesky User Search',
		platform: 'Bluesky',
		fields: [
			{
				name: 'query',
				label: 'Search text',
				pattern: '[^\\x00-\\x1f\\x7f]{1,160}',
			},
		],
	},
	{
		id: 'pinterest.pin',
		title: 'Pinterest Pin',
		platform: 'Pinterest',
		fields: [
			{
				name: 'id',
				label: 'Pin ID',
				pattern: '[0-9]{1,32}',
			},
		],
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
		id: 'reddit.comment_search',
		title: 'Reddit Comment Search',
		platform: 'Reddit',
		fields: [
			{
				name: 'query',
				label: 'Search text',
				pattern: '[^\\x00-\\x1f\\x7f]{1,160}',
			},
		],
	},
	{
		id: 'reddit.subreddit',
		title: 'Reddit Community',
		platform: 'Reddit',
		fields: [
			{
				name: 'community',
				label: 'Community name without r/',
				pattern: '[A-Za-z0-9_]{1,32}',
			},
		],
	},
	{
		id: 'reddit.subreddit_comments',
		title: 'Reddit Community Comments',
		platform: 'Reddit',
		fields: [
			{
				name: 'community',
				label: 'Community name without r/',
				pattern: '[A-Za-z0-9_]{1,32}',
			},
		],
	},
	{
		id: 'reddit.subreddit_feed',
		title: 'Reddit Community Posts',
		platform: 'Reddit',
		fields: [
			{
				name: 'community',
				label: 'Community name without r/',
				pattern: '[A-Za-z0-9_]{1,32}',
			},
		],
	},
	{
		id: 'reddit.subreddit_rules',
		title: 'Reddit Community Rules',
		platform: 'Reddit',
		fields: [
			{
				name: 'community',
				label: 'Community name without r/',
				pattern: '[A-Za-z0-9_]{1,32}',
			},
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
		id: 'twitch.team',
		title: 'Twitch Team',
		platform: 'Twitch',
		fields: [
			{
				name: 'slug',
				label: 'Public team slug',
				pattern: '[A-Za-z0-9_-]{1,120}',
			},
		],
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
		id: 'youtube.channel_search',
		title: 'YouTube Channel Video Search',
		platform: 'YouTube',
		fields: [
			{
				name: 'channel',
				label: 'YouTube channel ID starting with UC',
				pattern: 'UC[A-Za-z0-9_-]{22}',
			},
			{
				name: 'query',
				label: 'Search text',
				pattern: '[^\\x00-\\x1f\\x7f]{1,160}',
			},
		],
	},
	{
		id: 'youtube.comments',
		title: 'YouTube Video Comments',
		platform: 'YouTube',
		fields: [
			{
				name: 'video',
				label: 'YouTube video ID',
				pattern: '[A-Za-z0-9_-]{11}',
			},
		],
	},
	{
		id: 'youtube.hashtag',
		title: 'YouTube Hashtag Videos',
		platform: 'YouTube',
		fields: [
			{
				name: 'tag',
				label: 'Hashtag without #',
				pattern: '[\\w-]{1,100}',
			},
		],
	},
	{
		id: 'youtube.search',
		title: 'YouTube Video Search',
		platform: 'YouTube',
		fields: [
			{
				name: 'query',
				label: 'Search text',
				pattern: '[^\\x00-\\x1f\\x7f]{1,160}',
			},
		],
	},
	{
		id: 'youtube.suggestions',
		title: 'YouTube Search Suggestions',
		platform: 'YouTube',
		fields: [
			{
				name: 'query',
				label: 'Search text',
				pattern: '[^\\x00-\\x1f\\x7f]{1,160}',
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
		id: 'tiktok.trending_videos',
		title: 'TikTok Trending Videos',
		platform: 'TikTok',
		fields: [{ name: 'country', label: 'Two-letter uppercase country code', pattern: '[A-Z]{2}' }],
	},
];
