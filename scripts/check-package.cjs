const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const pkg = require('../package.json');
assert.deepEqual(Object.keys(pkg.peerDependencies), ['n8n-workflow']);
for (const field of [
	'dependencies',
	'optionalDependencies',
	'bundledDependencies',
	'bundleDependencies',
])
	assert.equal(Object.keys(pkg[field] || {}).length, 0);
for (const hook of ['preinstall', 'install', 'postinstall', 'prepare', 'prepack', 'postpack'])
	assert(!pkg.scripts[hook]);
const [pack] = JSON.parse(readFileSync(0, 'utf8'));
for (const { path } of pack.files) {
	assert.match(
		path,
		/^(LICENSE|README\.md|package\.json|dist\/(credentials|nodes\/ReachSocial)\/[\w.-]+\.(js|d\.ts|js\.map|json|svg))$/,
	);
	if (!path.endsWith('.js')) continue;
	const js = readFileSync(path, 'utf8');
	for (const [, name] of js.matchAll(/require\(["']([^"']+)["']\)/g))
		assert(['n8n-workflow', './operations', './firstPages'].includes(name));
	assert.doesNotMatch(js, /child_process|\beval\s*\(|new Function\s*\(|process\.env|\bfetch\s*\(/);
}
for (const file of [...pkg.n8n.credentials, ...pkg.n8n.nodes])
	assert(pack.files.some((f) => f.path === file));
