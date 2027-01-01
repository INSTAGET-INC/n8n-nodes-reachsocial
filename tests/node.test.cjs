const { test } = require('node:test');
const marker = 'n8n/' + require('../package.json').version;
const assert = require('node:assert/strict');
const { ReachSocial } = require('../dist/nodes/ReachSocial/ReachSocial.node');
const { ReachSocialApi } = require('../dist/credentials/ReachSocialApi.credentials');
const node = new ReachSocial();
const key = '910b93fc-2762-4b7f-b64a-c8cfc9ea3dc4';
const base = 'https://reachsocial.dev/v1/account';
const input = {
	resource: 'instagram',
	operation: 'profile',
	url: 'https://www.instagram.com/instagram/',
	allowPaidCredits: false,
	requestKey: '',
};
function execute(params, { calls = [], retry = false, keep = false, fail = false } = {}) {
	const ctx = {
		getInputData: () => params.map(() => ({ json: {} })),
		getNode: () => ({ name: 'ReachSocial', retryOnFail: retry }),
		getNodeParameter: (name, i) => params[i][name],
		continueOnFail: () => keep,
		helpers: {
			async httpRequestWithAuthentication(credential, options) {
				assert.equal(credential, 'reachSocialApi');
				calls.push(options);
				if (fail) throw Object.assign(new Error('sensitive header'), { statusCode: 503 });
				return { status: 'success', data: { sample: true } };
			},
		},
	};
	return node.execute.call(ctx);
}
test('credential checks balance and keeps the key in an encrypted credential', () => {
	const auth = new ReachSocialApi();
	assert.equal(auth.properties[0].typeOptions.password, true);
	assert.equal(auth.test.request.headers['X-ReachSocial-Client'], marker);
	assert.equal(auth.test.request.headers['X-ReachSocial-Event'], 'credential-check');
	assert.equal(auth.test.request.baseURL + auth.test.request.url, base + '/balance');
	assert.equal(
		auth.authenticate.properties.headers.Authorization,
		'=Bearer {{$credentials.apiKey}}',
	);
});
const services =
	'facebook.profile instagram.profile instagram.comments instagram.feed instagram.highlight instagram.post reddit.comments reddit.post reddit.search tiktok.profile tiktok.video tiktok.comments tiktok.feed x.profile x.feed x.post youtube.channel youtube.feed youtube.transcript youtube.video'.split(
		' ',
	);
test('the picker exposes exactly the public catalog and two account operations', () => {
	const all = node.description.properties
		.filter((p) => p.name === 'operation')
		.flatMap((p) => p.options.map((o) => p.displayOptions.show.resource[0] + '.' + o.value));
	assert.deepEqual(
		all.sort(),
		[
			...services,
			...[
				'bluesky.feed',
				'bluesky.profile',
				'bluesky.trending',
				'bluesky.user_search',
				'crossref.affiliation_works',
				'crossref.author_works',
				'crossref.books',
				'crossref.conference_papers',
				'crossref.datasets',
				'crossref.journal_articles',
				'crossref.journal_works',
				'crossref.journals',
				'crossref.publishers',
				'crossref.search',
				'instagram.location',
				'instagram.reels_audio',
				'openalex.funders',
				'openalex.institutions',
				'openalex.publication_trend',
				'openalex.publishers',
				'openalex.sources',
				'openalex.topics',
				'openalex.works',
				'pinterest.pin',
				'pinterest.profile',
				'pinterest.user_boards',
				'reddit.comment_search',
				'reddit.popular',
				'reddit.subreddit',
				'reddit.subreddit_comments',
				'reddit.subreddit_feed',
				'reddit.subreddit_rules',
				'reddit.subreddit_search',
				'reddit.user_comments',
				'reddit.user_posts',
				'threads.feed',
				'threads.media',
				'threads.post',
				'threads.profile',
				'threads.search',
				'tiktok.collections',
				'tiktok.comment_replies',
				'tiktok.hashtag_search',
				'tiktok.search',
				'tiktok.transcript',
				'tiktok.trending_hashtags',
				'tiktok.trending_videos',
				'tiktok.user_search',
				'twitch.clips',
				'twitch.games',
				'twitch.profile',
				'twitch.team',
				'twitch.videos',
				'wikidata.search',
				'wikidata.social_ids',
				'wikipedia.article_views',
				'wikipedia.countries',
				'wikipedia.devices',
				'wikipedia.top',
				'wikipedia.views',
				'youtube.channel_search',
				'youtube.chapters',
				'youtube.comments',
				'youtube.hashtag',
				'youtube.playlists',
				'youtube.search',
				'youtube.suggestions',
			],
			'account.recover',
			'account.balance',
		].sort(),
	);
});
for (const id of services)
	test(id + ' sends exactly the documented input and cannot spend by default', async () => {
		const [resource, operation] = id.split('.');
		const params = {
			...input,
			resource,
			operation,
			query: 'test',
			cursor: 'next',
			language: 'en',
			maxItems: 5,
		};
		const body = operation === 'search' ? { query: 'test' } : { url: input.url };
		if (['feed', 'highlight'].includes(operation)) body.max_items = 5;
		if (['comments', 'search'].includes(operation) || id === 'tiktok.feed') body.cursor = 'next';
		if (id === 'youtube.transcript') body.language = 'en';
		const calls = [];
		const [[out]] = await execute([params], { calls });
		assert.equal(calls.length, 1);
		const request = calls[0];
		assert.equal(request.url, base + '/execute/' + id);
		assert.equal(request.method, 'POST');
		assert.equal(request.disableFollowRedirect, true);
		assert.deepEqual(request.body, body);
		assert.equal(request.headers['X-ReachSocial-Client'], marker);
		assert.equal(request.headers['X-Maximum-Credits'], '0');
		assert.match(out.json.requestKey, /^[0-9a-f]{64}$/);
		assert.equal(out.json.requestKey, request.headers['Idempotency-Key']);
	});
test('balance and explicit recovery never execute', async () => {
	const calls = [];
	const [items] = await execute(
		[
			{ resource: 'account', operation: 'balance' },
			{ resource: 'account', operation: 'recover', requestKey: key },
		],
		{ calls },
	);
	assert.equal(calls[0].method, 'GET');
	assert.equal(calls[0].headers['X-ReachSocial-Client'], marker);
	assert.equal(calls[0].url, base + '/balance');
	assert.equal(calls[1].url, base + '/requests/recover');
	assert.deepEqual(calls[1].body, {});
	assert.deepEqual(calls[1].headers, {
		'X-ReachSocial-Client': marker,
		'Idempotency-Key': key,
		'X-Maximum-Credits': '0',
	});
	assert.deepEqual(
		items.map((i) => i.pairedItem.item),
		[0, 1],
	);
});
test('explicit paid opt-in uses a saved key and limits each call to one credit', async () => {
	const calls = [];
	await execute([{ ...input, requestKey: key, allowPaidCredits: true }], { calls });
	assert.deepEqual(calls[0].headers, {
		'X-ReachSocial-Client': marker,
		'Idempotency-Key': key,
		'X-Maximum-Credits': '1',
	});
});
test('invalid inputs, unsafe retries, and unknown services stop before dispatch', async () => {
	const calls = [];
	for (const patch of [
		{ allowPaidCredits: true },
		{ requestKey: 'short' },
		{ resource: 'news', operation: 'person' },
		{ operation: 'feed', maxItems: 31 },
		{ resource: 'account', operation: 'recover' },
		{ url: 'file:///local' },
	]) {
		await assert.rejects(execute([{ ...input, ...patch }], { calls }));
	}
	await assert.rejects(execute([input], { calls, retry: true }));
	assert.equal(calls.length, 0);
});
test('an uncertain request exposes only its recovery key and status, never auto-retries', async () => {
	const calls = [];
	const [[item]] = await execute([{ ...input, requestKey: key }], {
		calls,
		keep: true,
		fail: true,
	});
	assert.match(item.json.error, /503/);
	assert.match(item.json.error, /temporarily unavailable/);
	assert.doesNotMatch(item.json.error, /sensitive header/);
	assert.equal(item.json.requestKey, key);
	assert.equal(calls.length, 1);
	await assert.rejects(
		execute([{ ...input, requestKey: key }], { fail: true }),
		(e) => e.message.includes(key) && !e.message.includes('sensitive header'),
	);
});
test('pairing survives failed items and duplicate keys are rejected', async () => {
	const calls = [];
	const [out] = await execute(
		[{ ...input, requestKey: key }, { ...input, requestKey: key }, input],
		{ keep: true, calls },
	);
	assert.equal(calls.length, 2);
	assert.match(out[1].json.error, /different request key/);
	assert.equal(out[2].pairedItem.item, 2);
});

test('new native examples are connected, manual and Free-only', () => {
	for (const id of ['youtube-feed', 'youtube-transcript', 'tiktok-profile', 'reddit-search']) {
		const example = require('../examples/native-' + id + '.json');
		assert.equal(example.active, false);
		const [start, config, crypto, action] = example.nodes;
		assert.equal(start.type, 'n8n-nodes-base.manualTrigger');
		assert.equal(crypto.parameters.dataPropertyName, 'requestKey');
		assert.equal(crypto.parameters.encodingType, 'uuid');
		const input = JSON.parse(config.parameters.jsonOutput).input;
		assert(input.url || input.query);
		assert.equal(action.parameters.allowPaidCredits, false);
		assert.equal(action.retryOnFail, false);
		assert(!action.credentials);
		assert.equal(action.parameters.requestKey, '={{ $json.requestKey }}');
		for (let i = 0; i < 3; i++)
			assert.equal(
				example.connections[example.nodes[i].name].main[0][0].node,
				example.nodes[i + 1].name,
			);
	}
});
