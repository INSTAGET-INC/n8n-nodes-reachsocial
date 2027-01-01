const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');

const { firstPages } = require('../dist/nodes/ReachSocial/firstPages');
const examples = {
	'bluesky.feed': { handle: 'example' },
	'bluesky.profile': { handle: 'example' },
	'bluesky.trending': {},
	'bluesky.user_search': { query: 'space' },
	'crossref.affiliation_works': { query: 'robotics' },
	'crossref.author_works': { query: 'Darwin' },
	'crossref.books': { query: 'robotics' },
	'crossref.conference_papers': { query: 'robotics' },
	'crossref.datasets': { query: 'robotics' },
	'crossref.journal_articles': { query: 'robotics' },
	'crossref.journal_works': { issn: '0028-0836' },
	'crossref.journals': { query: 'robotics' },
	'crossref.publishers': { query: 'robotics' },
	'crossref.search': { query: 'robotics' },
	'instagram.location': { id: '123456789' },
	'instagram.reels_audio': { id: '123456789' },
	'openalex.funders': { query: 'open' },
	'openalex.institutions': { query: 'open' },
	'openalex.publication_trend': { query: 'open' },
	'openalex.publishers': { query: 'open' },
	'openalex.sources': { query: 'open' },
	'openalex.topics': { query: 'open' },
	'openalex.works': { query: 'open' },
	'pinterest.pin': { id: '123456789' },
	'pinterest.profile': { handle: 'example' },
	'pinterest.user_boards': { handle: 'example' },
	'reddit.comment_search': { query: 'space' },
	'reddit.popular': {},
	'reddit.subreddit': { community: 'Space' },
	'reddit.subreddit_comments': { community: 'Space' },
	'reddit.subreddit_feed': { community: 'Space' },
	'reddit.subreddit_rules': { community: 'Space' },
	'reddit.subreddit_search': { query: 'space' },
	'reddit.user_comments': { handle: 'example' },
	'reddit.user_posts': { handle: 'example' },
	'threads.feed': { handle: 'example' },
	'threads.media': { handle: 'example' },
	'threads.post': { handle: 'example', code: 'abc' },
	'threads.profile': { handle: 'example' },
	'threads.search': { query: 'space' },
	'tiktok.collections': { id: '123456789' },
	'tiktok.comment_replies': { id: '123456789', comment: '456' },
	'tiktok.hashtag_search': { query: 'space' },
	'tiktok.search': { query: 'space' },
	'tiktok.transcript': { id: '123456789' },
	'tiktok.trending_hashtags': { country: 'JP' },
	'tiktok.trending_videos': { country: 'JP' },
	'tiktok.user_search': { query: 'space' },
	'twitch.clips': { handle: 'example' },
	'twitch.games': {},
	'twitch.profile': { handle: 'example' },
	'twitch.team': { slug: 'sky' },
	'twitch.videos': { handle: 'example' },
	'wikidata.search': { query: 'robotics' },
	'wikidata.social_ids': { entity: 'Q23548' },
	'wikipedia.article_views': { article: 'Robotics', month: '202611' },
	'wikipedia.countries': { month: '202611' },
	'wikipedia.devices': { month: '202611' },
	'wikipedia.top': { month: '202611' },
	'wikipedia.views': { month: '202611' },
	'youtube.channel_search': { channel: 'UCAAAAAAAAAAAAAAAAAAAAAA', query: 'space' },
	'youtube.chapters': { video: 'abcdefghijk' },
	'youtube.comments': { video: 'abcdefghijk' },
	'youtube.hashtag': { tag: 'space' },
	'youtube.playlists': { channel: 'UCAAAAAAAAAAAAAAAAAAAAAA' },
	'youtube.search': { query: 'space' },
	'youtube.suggestions': { query: 'space' },
};
const cases = firstPages.map((page) => ({ ...page, input: examples[page.id] }));
assert.deepEqual(Object.keys(examples).sort(), cases.map((page) => page.id).sort());
const { ReachSocial } = require('../dist/nodes/ReachSocial/ReachSocial.node');
const node = new ReachSocial();
const fields = node.description.properties;
const picker = fields
	.filter((p) => p.name === 'operation')
	.flatMap((p) => p.options.map((o) => p.displayOptions.show.resource[0] + '.' + o.value));
const fixture = process.env.REACHSOCIAL_TEST_CASES;
if (fixture) {
	test('the projected picker matches the reviewed catalog', () => {
		const file = require('node:path').join(require('node:path').dirname(fixture), 'services.json');
		const { services } = JSON.parse(readFileSync(file, 'utf8'));
		const expected = services.map(({ id }) => id).sort();
		assert.deepEqual(picker.filter((id) => !id.startsWith('account.')).sort(), expected);
		for (const entry of cases) {
			const service = services.find((s) => s.id === entry.id);
			assert.deepEqual(
				entry.fields.map((f) => f.name),
				service.inputs.map((f) => f.name),
			);
			assert.equal(service.title, entry.title);
		}
	});
}

test('reject malformed TikTok identifiers and country codes before sending', async () => {
	const calls = [];
	for (const params of [
		{ operation: 'collections', id: '@username' },
		{ operation: 'comment_replies', id: '123', comment: '4.5' },
		{ operation: 'trending_videos', country: 'usa' },
		{ operation: 'trending_videos', country: 'jp' },
	]) {
		await assert.rejects(run({ resource: 'tiktok', requestKey: '', ...params }, calls));
	}
	assert.equal(calls.length, 0);
});

const key = '8bc07fd8-bd90-4181-b199-e3d4dcdb5da7';

function visible(params) {
	return fields.filter(
		({ displayOptions: opts }) =>
			Object.entries(opts?.show ?? {}).every(([name, values]) => values.includes(params[name])) &&
			!Object.entries(opts?.hide ?? {}).some(([name, values]) => values.includes(params[name])),
	);
}

async function run(params, calls) {
	return node.execute.call({
		getInputData: () => [{ json: {} }],
		getNode: () => ({ name: 'ReachSocial' }),
		getNodeParameter: (name) => params[name],
		continueOnFail: () => false,
		helpers: {
			httpRequestWithAuthentication: async (auth, options) => {
				assert.equal(auth, 'reachSocialApi');
				calls.push(options);
				return { status: 'success', data: { items: [] } };
			},
		},
	});
}

for (const entry of cases)
	test('isolated picker and request for ' + entry.id, async () => {
		const [resource, operation] = entry.id.split('.');
		assert.equal(picker.filter((id) => id === entry.id).length, 1);
		const params = {
			resource,
			operation,
			url: 'stale',
			maxItems: 12,
			cursor: 'stale',
			query: 'stale',
			language: 'en',
			...entry.input,
			requestKey: '',
			allowPaidCredits: false,
		};
		const controls = visible(params).map((p) => p.name);
		assert.deepEqual(
			controls.sort(),
			[
				'resource',
				'operation',
				'requestKey',
				'allowPaidCredits',
				...Object.keys(entry.input),
			].sort(),
		);
		const calls = [];
		const [[output]] = await run(params, calls);
		assert.equal(calls[0].url, 'https://reachsocial.dev/v1/account/execute/' + entry.id);
		const body = entry.fields.length ? entry.input : '{}';
		assert.deepEqual(calls[0].body, body);
		if (!entry.fields.length) assert.equal(calls[0].headers['Content-Type'], 'application/json');
		assert.equal(calls[0].headers['X-Maximum-Credits'], '0');
		assert.equal(output.json.requestKey, calls[0].headers['Idempotency-Key']);
		assert(output.json.requestKey.length >= 32);
		for (const field of entry.fields) {
			await assert.rejects(run({ ...params, [field.name]: '' }, calls));
			await assert.rejects(run({ ...params, [field.name]: 'a'.repeat(161) }, calls));
		}
		await assert.rejects(run({ ...params, allowPaidCredits: true }, calls));
		assert.equal(calls.length, 1);
		await run({ ...params, allowPaidCredits: true, requestKey: key }, calls);
		assert.deepEqual(calls[1].body, body);
		assert.equal(calls[1].headers['X-Maximum-Credits'], '1');
		assert.equal(calls[1].headers['Idempotency-Key'], key);
	});

test('legacy inputs and recovery stay unchanged when extra tools are loaded', async () => {
	const calls = [];
	for (const [resource, operation, input] of [
		['instagram', 'comments', { url: 'https://instagram.com/p/example', cursor: 'next' }],
		['reddit', 'search', { query: 'public news', cursor: 'next' }],
		['tiktok', 'feed', { url: 'https://tiktok.com/@example', cursor: 'next', max_items: 5 }],
	]) {
		const params = { resource, operation, ...input, maxItems: 5, requestKey: '' };
		const names = visible(params).map((p) => p.name);
		for (const k of Object.keys(input)) assert(names.includes(k === 'max_items' ? 'maxItems' : k));
		await run(params, calls);
		assert.deepEqual(calls.at(-1).body, input);
	}
	await run({ resource: 'account', operation: 'recover', requestKey: key }, calls);
	assert.equal(calls.at(-1).url, 'https://reachsocial.dev/v1/account/requests/recover');
	assert.deepEqual(calls.at(-1).body, {});
	assert.equal(calls.at(-1).headers['Idempotency-Key'], key);
});
