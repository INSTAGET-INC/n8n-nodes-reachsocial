// Compare the built picker to a public GET /v1/services response on stdin.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { ReachSocial } = require('../dist/nodes/ReachSocial/ReachSocial.node');

const { services } = JSON.parse(readFileSync(0, 'utf8'));
assert(Array.isArray(services) && services.length > 0, 'Expected a nonempty public services list');
const ids = services.map((service) => service.id);
assert.equal(new Set(ids).size, ids.length, 'Duplicate public service IDs');
const picker = new ReachSocial().description.properties
	.filter((field) => field.name === 'operation')
	.flatMap((field) => {
		const [resource] = field.displayOptions.show.resource;
		return resource === 'account' ? [] : field.options.map(({ value }) => resource + '.' + value);
	});
assert.deepEqual(picker.sort(), ids.sort());
console.log('All ' + ids.length + ' public service IDs match the ReachSocial picker.');
