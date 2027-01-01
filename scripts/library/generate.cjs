// Build after npm run build. The compiled picker owns the operation list.
const fs = require('node:fs');
const { createHash } = require('node:crypto');
const { platforms } = require('../../dist/nodes/ReachSocial/operations');
const { firstPages } = require('../../dist/nodes/ReachSocial/firstPages');
const { recipes, analyse, prepare } = require('./recipes.cjs');
const slug = (s) => s.replace(/[._]/g, '-');
const id = (s) =>
	createHash('sha256')
		.update('reachsocial/' + s)
		.digest('hex')
		.slice(0, 16);
const tags = (names) =>
	[...new Set(['reachsocial', 'free-only', ...names])].map((name) => ({
		id: id('tag/' + name),
		name,
	}));
const write = (file, w) => fs.writeFileSync(file, JSON.stringify(w, null, 2) + '\n');
const labels = {},
	inputs = {};
const profiles = {
	instagram: 'https://www.instagram.com/instagram/',
	x: 'https://x.com/NASA',
	facebook: 'https://www.facebook.com/NASA/',
	tiktok: 'https://www.tiktok.com/@tiktok',
	youtube: 'https://www.youtube.com/@YouTube',
};
const posts = {
	instagram: 'https://www.instagram.com/p/REPLACE_CODE/',
	reddit: 'https://www.reddit.com/r/space/comments/abc123/example/',
	x: 'https://x.com/NASA/status/1234567890123456789',
	youtube: 'https://www.youtube.com/watch?v=jNQXAC9IVRw',
	tiktok: 'https://www.tiktok.com/@tiktok/video/1234567890123456789',
};
const defaults = {
	month: '202611',
	article: 'Robotics',
	entity: 'Q23548',
	issn: '0028-0836',

	id: '123456789',
	comment: '123456789',
	video: 'jNQXAC9IVRw',
	country: 'US',
	query: 'space exploration',
	tag: 'space',
	code: 'REPLACE_CODE',
	channel: 'UC_x5XG1OV2P6uZZ5FSM9Ttw',
	community: 'space',
	slug: 'teamliquid',
};
const handles = {
	bluesky: 'bsky.app',
	threads: 'instagram',
	pinterest: 'pinterest',
	twitch: 'twitch',
	reddit: 'reddit',
};
for (const p of platforms.filter((p) => p.value !== 'account')) {
	for (const [name, op] of p.actions) {
		const sid = p.value + '.' + op;
		const page = firstPages.find((s) => s.id === sid);

		labels[sid] = page?.title || p.name + ' ' + name.replace(/^Get /, '');
		if (sid === 'crossref.author_works') inputs[sid] = { query: 'Darwin' };
		else if (p.value === 'openalex') inputs[sid] = { query: 'open' };
		else if (page)
			inputs[sid] = Object.fromEntries(
				page.fields.map(({ name: k }) => [k, k === 'handle' ? handles[p.value] : defaults[k]]),
			);
		else if (op === 'search') inputs[sid] = { query: defaults.query };
		else
			inputs[sid] = {
				url:
					op === 'highlight'
						? 'https://www.instagram.com/stories/highlights/123456789/'
						: ['feed', 'channel', 'profile'].includes(op)
							? profiles[p.value]
							: posts[p.value],
			};
	}
}
const index = [];
function make(file, title, ops, config, topics, description, kind) {
	const recipe = !!kind;
	const nodes = [],
		connections = {};
	const names = ops.map((sid, i) => i + 1 + ' · ' + labels[sid]);
	const categories = tags([...ops.map((x) => x.split('.')[0]), ...topics]);
	let prev;
	function add(name, type, version, parameters) {
		const n = {
			id: id(file + name),
			name,
			type: type.includes('.') ? type : 'n8n-nodes-base.' + type,
			typeVersion: version,
			parameters,
			position: [nodes.length * 240, 340],
		};
		if (prev) connections[prev] = { main: [[{ node: name, type: 'main', index: 0 }]] };
		prev = name;
		nodes.push(n);
		return n;
	}
	const code = (name, jsCode) => add(name, 'code', 2, { mode: 'runOnceForAllItems', jsCode });
	add('Run manually', 'manualTrigger', 1, {});
	add('Edit inputs', 'set', 3.4, {
		mode: 'raw',
		jsonOutput: JSON.stringify(config, null, 2),
		options: {},
	});
	for (const [i, sid] of ops.entries()) {
		const [resource, operation] = sid.split('.');
		if (recipe) {
			const source = i ? '$input.first().json' : 'null';
			code(
				'Prepare ' + (i + 1),
				'return (' +
					prepare.toString() +
					')(' +
					JSON.stringify(kind) +
					',' +
					i +
					', $("Edit inputs").first().json, ' +
					source +
					');',
			);
		}
		add('Save key ' + (i + 1), 'crypto', 1, {
			action: 'generate',
			encodingType: 'uuid',
			dataPropertyName: 'requestKey',
		});
		const params = {
			resource,
			operation,
			requestKey: '={{ $json.requestKey }}',
			allowPaidCredits: false,
		};
		for (const field of Object.keys(inputs[sid])) params[field] = '={{ $json.' + field + ' }}';
		if (!firstPages.some((s) => s.id === sid)) {
			if (['feed', 'highlight'].includes(operation)) params.maxItems = 10;
			if (['comments', 'search'].includes(operation) || sid === 'tiktok.feed') params.cursor = '';
			if (sid === 'youtube.transcript') params.language = '';
		}
		add(names[i], 'n8n-nodes-reachsocial.reachSocial', 1, params).retryOnFail = false;
	}
	if (recipe) {
		const rows = names.map((name) => '$(' + JSON.stringify(name) + ').first().json').join(', ');
		code(
			'Build report',
			'return (' +
				analyse.toString() +
				')(' +
				JSON.stringify(kind) +
				', $("Edit inputs").first().json, [' +
				rows +
				'], ' +
				JSON.stringify(ops) +
				', ' +
				JSON.stringify(categories.map((t) => t.name)) +
				');',
		);
		add('Download JSON', 'convertToFile', 1.1, {
			operation: 'toJson',
			mode: 'each',
			binaryPropertyName: 'data',
			options: { fileName: file + '.json', format: true },
		});
	}
	const count = ops.length;
	const note =
		'## ' +
		title +
		'\n' +
		description +
		'\n\n' +
		(Object.keys(config).length
			? 'Replace the samples in **Edit inputs**. Keep IDs as strings. '
			: 'No inputs needed. ') +
		'Select a ReachSocial API credential on each ReachSocial node. Up to ' +
		count +
		' free call' +
		(count === 1 ? '' : 's') +
		'. For a timeout or pending result use Account → Recover Request with the matching UUID from **Save key** before restarting.\n\n[Create a scoped key](https://reachsocial.dev/app?utm_source=n8n&utm_campaign=template#keys) · ' +
		categories.map((t) => '#' + t.name).join(' ');
	nodes.push({
		id: id(file + 'note'),
		name: 'Guide',
		type: 'n8n-nodes-base.stickyNote',
		typeVersion: 1,
		position: [0, 0],
		parameters: { content: note, width: 930, height: 280, color: 5 },
	});
	const path = (recipe ? 'recipes/' : 'actions/') + file + '.json';
	write('library/' + path, {
		name: title,
		active: false,
		settings: { executionOrder: 'v1' },
		tags: categories,
		nodes,
		connections,
	});
	index.push({ title, path, ops, description, tags: categories.map((t) => t.name) });
}
for (const folder of ['library/actions', 'library/recipes'])
	fs.mkdirSync(folder, { recursive: true });
for (const recipe of recipes) make(...recipe);
for (const [sid, config] of Object.entries(inputs)) {
	const op = sid.split('.')[1];
	const desc =
		'[See inputs and result fields](https://reachsocial.dev/services/' +
		sid +
		'?utm_source=n8n&utm_campaign=template). ' +
		(sid === 'threads.post'
			? 'Copy the handle and code from the same post. '
			: sid === 'tiktok.comment_replies'
				? 'Match the video and parent comment IDs. '
				: '') +
		'Review data in the last node.';
	make(slug(sid), labels[sid], [sid], config, [slug(op), 'starter'], desc);
}
for (const folder of ['examples', 'workflows']) {
	for (const f of fs.readdirSync(folder).filter((s) => s.endsWith('.json'))) {
		const path = folder + '/' + f,
			w = JSON.parse(fs.readFileSync(path));
		const ops = w.nodes.flatMap((n) =>
			n.type === 'n8n-nodes-reachsocial.reachSocial'
				? [n.parameters.resource + '.' + n.parameters.operation]
				: n.type.endsWith('.httpRequest')
					? [n.parameters.url.split('/').pop()]
					: [],
		);
		w.tags = tags([
			...ops.flatMap((sid) => sid.split('.').map(slug)),
			folder === 'examples' ? 'native' : 'http',
			f.slice(0, -5),
		]);
		const notes = w.nodes.filter((n) => n.type.endsWith('.stickyNote'));
		for (const note of notes) {
			note.parameters.content = note.parameters.content.replace(
				'https://reachsocial.dev/app)',
				'https://reachsocial.dev/app?utm_source=n8n&utm_campaign=template#keys)',
			);
		}
		const guide = notes.at(-1)?.parameters;
		if (guide && !guide.content.includes('#reachsocial ')) {
			guide.content += '\n\n' + w.tags.map((t) => '#' + t.name).join(' ');
			guide.height += 60;
		}
		write(path, w);
	}
}
const table = (rows) =>
	[
		'| Workflow | Calls ≤ | Tags |',
		'| --- | ---: | --- |',
		...rows.map(
			(r) =>
				'| [' +
				r.title +
				'](' +
				r.path +
				') | ' +
				r.ops.length +
				' | ' +
				r.tags.slice(2).join(', ') +
				' |',
		),
	].join('\n');
const guide = fs.readFileSync('scripts/library/guide.md', 'utf8');
const groups = platforms
	.filter((p) => p.value !== 'account')
	.map(
		(p) =>
			'### ' +
			p.name +
			'\n\n' +
			table(
				index.filter((r) => r.path.startsWith('actions/') && r.ops[0].startsWith(p.value + '.')),
			),
	);
fs.writeFileSync(
	'library/README.md',
	[
		guide.trim(),
		'## Recipes',
		table(index.filter((r) => r.path.startsWith('recipes/'))),
		...recipes.map(
			([file, title, ops, config, topics, desc]) =>
				'**[' +
				title +
				'](recipes/' +
				file +
				'.json)** — ' +
				desc +
				'\n\n' +
				ops.map((s) => '\x60' + s + '\x60').join(' → '),
		),
		'## Single actions',
		...groups,
	].join('\n\n') + '\n',
);
