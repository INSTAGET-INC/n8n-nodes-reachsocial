const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, readdirSync } = require('node:fs');
const { randomUUID } = require('node:crypto');
const { ReachSocial } = require('../dist/nodes/ReachSocial/ReachSocial.node');
const { platforms } = require('../dist/nodes/ReachSocial/operations');
const { analyse, prepare } = require('../scripts/library/recipes.cjs');
const node = new ReachSocial();
const catalog = platforms
	.filter((p) => p.value !== 'account')
	.flatMap((p) => p.actions.map((a) => p.value + '.' + a[1]));
const covered = [];
const tagIds = new Map();
const url = {
	instagram: 'https://www.instagram.com/p/AAA/',
	reddit: 'https://reddit.com/comments/abc123',
	tiktok: 'https://www.tiktok.com/@user/video/1234',
	x: 'https://x.com/NASA/status/1234',
};
const seen = new Set();
function fixture(sid, input) {
	const s = sid.split('.')[0];
	const sample = {
		text: (input.query || 'test') + ' great',
		title: 'Sky',
		platform_id: 'jNQXAC9IVRw',
		canonical_url: url[s],
		metrics: { likes: 2, views: 2, comments: 2 },
	};
	return {
		status: 'success',
		data: {
			items: [sample],
			item: sample,
			profile: { handle: 'test', counts: { followers: 0 } },
			comments: [{ text: 'How?' }],
			transcript: { canonical_url: input.url, segments: [{ text: 'test', start_ms: 0 }] },
		},
	};
}
for (const folder of ['library/actions', 'library/recipes', 'examples', 'workflows']) {
	for (const file of readdirSync(folder).filter((f) => f.endsWith('.json'))) {
		const w = JSON.parse(readFileSync(folder + '/' + file));
		const chain = w.nodes.filter((n) => !n.type.endsWith('.stickyNote'));
		const tags = w.tags.map((t) => t.name);
		test('Tags and safe defaults ' + file, () => {
			assert.equal(w.active, false);
			assert(tags.includes('reachsocial') && tags.includes('free-only'));
			assert.equal(tags.length, new Set(tags).size);
			for (const tag of w.tags) {
				assert.match(tag.name, /^[a-z0-9-]+$/);
				if (tagIds.has(tag.name)) assert.equal(tag.id, tagIds.get(tag.name));
				tagIds.set(tag.name, tag.id);
			}
			assert.equal(chain[0].type, 'n8n-nodes-base.manualTrigger');
			assert.equal(new Set(w.nodes.map((n) => n.name)).size, w.nodes.length);
			for (const [i, n] of chain.entries()) {
				assert(!n.credentials && !n.retryOnFail && !n.parameters.allowPaidCredits);
				if (i) assert.equal(w.connections[chain[i - 1].name].main[0][0].node, n.name);
				if (n.type.endsWith('.reachSocial')) assert(tags.includes(n.parameters.resource));
			}
		});
		if (!folder.startsWith('library')) continue;
		test('Run ' + file, async () => {
			let json = {};
			const store = new Map();
			const ref = (name) => ({ first: () => ({ json: store.get(name) }) });
			for (const n of chain) {
				const p = n.parameters;
				switch (n.type.split('.').pop()) {
					case 'manualTrigger':
						break;
					case 'set':
						json = JSON.parse(p.jsonOutput);
						break;
					case 'crypto':
						assert.equal(p.encodingType, 'uuid');
						json = { ...json, [p.dataPropertyName]: randomUUID() };
						break;
					case 'code': {
						const rows = new Function('$input', '$', p.jsCode)({ first: () => ({ json }) }, ref);
						assert.equal(rows.length, 1);
						json = rows[0].json;
						break;
					}
					case 'reachSocial': {
						const sid = p.resource + '.' + p.operation;
						assert(catalog.includes(sid));
						if (folder.endsWith('actions')) covered.push(sid);
						const ctx = {
							getInputData: () => [{ json }],
							getNode: () => n,
							continueOnFail: () => false,
							getNodeParameter: (key) => {
								const v = p[key];
								if (typeof v !== 'string' || !v.startsWith('=')) return v;
								const field = v.match(/^=\{\{ \$json\.(\w+) \}\}$/)[1];
								assert(Object.hasOwn(json, field));
								return json[field];
							},
							helpers: {
								async httpRequestWithAuthentication(cred, options) {
									assert.equal(cred, 'reachSocialApi');
									assert.equal(options.url, 'https://reachsocial.dev/v1/account/execute/' + sid);
									assert.equal(options.headers['X-Maximum-Credits'], '0');
									const key = options.headers['Idempotency-Key'];
									assert.equal(key, json.requestKey);
									assert(!seen.has(key));
									seen.add(key);
									return fixture(sid, options.body);
								},
							},
						};
						const [[out]] = await node.execute.call(ctx);
						json = out.json;
						break;
					}
					case 'convertToFile':
						assert(json.at && json.sources.length >= 2);
						assert.deepEqual(json.tags, tags);
						assert(!JSON.stringify(json).includes('requestKey'));
						break;
					default:
						assert.fail(n.type);
				}
				store.set(n.name, json);
			}
		});
	}
}
test('Every public action has one starter', () => assert.deepEqual(covered.sort(), catalog.sort()));
test('Stop on pending requests and off-platform links', () => {
	assert.throws(() => prepare('thread', 1, {}, { status: 'pending' }), /recover/);
	assert.throws(() => analyse('market', {}, [{ status: 'pending' }], [], []), /recover/);
	assert.throws(() => prepare('instagram', 1, {}, fixture('reddit.search', {})), /matching/);
	assert.throws(() => prepare('compare', 0, { first: 'Test', second: 'test' }), /different/);
});
test('Market tone, duplicates, coverage and comparable snapshots', () => {
	const run = (rows, previous = null) =>
		analyse(
			'market',
			{ query: 'btc', previous },
			rows.map((group) => ({
				status: 'success',
				data: { items: group.map((text) => ({ text })) },
			})),
			['reddit.search', 'threads.search'],
			[],
		)[0].json;
	const a = [
		'btc rally',
		'btc breakout',
		'btc never bearish',
		'btc flat',
		'BTC rally!',
		'btc crash rally',
		'btcx bullish',
	];
	const b = ['btc dump', 'btc downside', 'btc crash'];
	const r = run([a, b]);
	assert.equal(r.review_flag, 'platforms disagree');
	assert.equal(r.snapshot.score, 0);
	assert.equal(r.review.duplicates, 1);
	assert.equal(r.review.excluded, 1);
	assert.equal(r.review.breakdown[0].mixed, 1);
	assert.equal(r.review.breakdown[0].unclassified, 1);
	assert.equal(run([a, []]).snapshot.score, null);
	const prev = { ...r.snapshot, at: '2026-01-01T00:00:00Z' };
	const good = ['btc upside', 'btc accumulation', 'btc bullish'];
	assert.equal(run([a, good], prev).change, 1);
	assert.equal(run([a, good], { ...prev, query: 'eth' }).change, null);
	assert.equal(run([a, good], { ...prev, coverage: 'reddit' }).change, null);
});
