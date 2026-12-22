const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, readdirSync } = require('node:fs');
const { join } = require('node:path');
const root = join(__dirname, '../workflows');
const files = readdirSync(root).filter((f) => f.endsWith('.json'));
const profile = (followers) => ({
	profile: { handle: 'test', display_name: '=not_a_formula', counts: { followers } },
});
const video = (views) => ({ type: 'video', metrics: { views } });
const post = {
	canonical_url: 'https://reddit.com/comments/abc123',
	text: 'Looking for an alternative',
	metrics: { comments: 2 },
};
const examples = {
	'instagram.profile': [profile(0), profile(200), profile(null)],
	'instagram.post': [{ item: { metrics: { views: 1000, likes: 20, comments: 5 } } }],
	'tiktok.feed': [{ items: [video(15), video(10), video(45)] }],
	'reddit.search': [{ items: [post, post] }],
	'youtube.transcript': [
		{
			transcript: {
				canonical_url: 'https://www.youtube.com/watch?v=jNQXAC9IVRw',
				segments: [
					{ text: 'Hello', start_ms: 0 },
					{ text: 'Next', start_ms: 123000 },
				],
			},
		},
	],
};
test('five independent HTTP templates are included', () => assert.equal(files.length, 5));
for (const file of files)
	test(file, () => {
		const w = JSON.parse(readFileSync(join(root, file), 'utf8'));
		assert.equal(w.active, false);
		assert(w.nodes.every((n) => n.type.startsWith('n8n-nodes-base.') && !n.credentials));
		const chain = w.nodes.filter((n) => !n.type.endsWith('.stickyNote'));
		assert.equal(chain.length, 7);
		for (const [i, n] of chain.slice(0, -1).entries())
			assert.equal(w.connections[n.name].main[0][0].node, chain[i + 1].name);
		const [, set, prep, crypto, request, format, download] = chain;
		const config = JSON.parse(set.parameters.jsonOutput);
		const inputs = new Function('$input', prep.parameters.jsCode)({
			first: () => ({ json: config }),
		});
		assert(
			inputs.length > 0 &&
				inputs.every((i) => i.json.input.query || i.json.input.url.startsWith('https://')),
		);
		assert.equal(crypto.parameters.encodingType, 'uuid');
		assert.equal(request.retryOnFail, false);
		const p = request.parameters;
		assert.equal(p.authentication, 'genericCredentialType');
		assert.equal(p.genericAuthType, 'httpHeaderAuth');
		assert.equal(p.options.redirect.redirect.followRedirects, false);
		assert.equal(p.jsonBody, '={{ $json.input }}');
		assert.deepEqual(
			Object.fromEntries(p.headerParameters.parameters.map((h) => [h.name, h.value])),
			{ 'X-Maximum-Credits': '0', 'Idempotency-Key': '={{ $json.requestKey }}' },
		);
		assert(p.url.startsWith('https://reachsocial.dev/v1/account/execute/'));
		const id = p.url.split('/').pop();
		const fn = new Function('$input', '$', format.parameters.jsCode);
		const output = fn(
			{ all: () => examples[id].map((data) => ({ json: { data, status: 'success' } })) },
			() => ({ first: () => ({ json: config }) }),
		).map((i) => i.json);
		assert.throws(() => fn({ all: () => [{ json: { status: 'dispatching' } }] }), /recover/);
		assert.equal(download.parameters.operation, id === 'youtube.transcript' ? 'toText' : 'csv');
		switch (id) {
			case 'instagram.profile':
				assert.deepEqual(
					output.map((r) => r.followers),
					[200, 0, ''],
				);
				assert.equal(output[0].name, "'=not_a_formula");
				break;
			case 'tiktok.feed':
				assert.equal(output[0].relative_views, 3);
				assert.equal(output[0].double_median, true);
				break;
			case 'reddit.search':
				assert.equal(output.length, 1);
				assert.equal(output[0].signal_count, 2);
				break;
			case 'instagram.post':
				assert.equal(output[0].interactions_per_100_views, 2.5);
				break;
			case 'youtube.transcript':
				assert.match(output[0].draft, /t=120s/);
				assert.match(output[0].draft, /Hello/);
				break;
			default:
				assert.fail('Unexpected template endpoint');
		}
	});
