import type { INodeProperties } from 'n8n-workflow';

import { firstPages } from './firstPages';

const original = [
	{
		name: 'Account',
		value: 'account',
		actions: [
			['Get Balance', 'balance', 'Get account balance'],
			['Recover Request', 'recover', 'Recover a previous request'],
		],
	},
	{
		name: 'Facebook',
		value: 'facebook',
		actions: [['Get Profile', 'profile', 'Get a Facebook profile']],
	},
	{
		name: 'Instagram',
		value: 'instagram',
		actions: [
			['Get Profile', 'profile', 'Get an Instagram profile'],
			['Get Comments', 'comments', 'Get Instagram comments'],
			['Get Feed', 'feed', 'Get an Instagram feed'],
			['Get Highlight', 'highlight', 'Get an Instagram saved highlight'],
			['Get Post', 'post', 'Get an Instagram post or reel'],
		],
	},
	{
		name: 'Reddit',
		value: 'reddit',
		actions: [
			['Get Comments', 'comments', 'Get Reddit comments'],
			['Get Post', 'post', 'Get a Reddit post'],
			['Search', 'search', 'Search Reddit posts'],
		],
	},
	{
		name: 'TikTok',
		value: 'tiktok',
		actions: [
			['Get Comments', 'comments', 'Get TikTok comments'],
			['Get Feed', 'feed', 'Get a TikTok feed'],
			['Get Profile', 'profile', 'Get a TikTok profile'],
			['Get Video', 'video', 'Get a TikTok video'],
		],
	},
	{
		name: 'X',
		value: 'x',
		actions: [
			['Get Feed', 'feed', 'Get public posts on X'],
			['Get Post', 'post', 'Get a post on X'],
			['Get Profile', 'profile', 'Get a profile on X'],
		],
	},
	{
		name: 'YouTube',
		value: 'youtube',
		actions: [
			['Get Channel', 'channel', 'Get a YouTube channel'],
			['Get Feed', 'feed', 'Get a YouTube channel feed'],
			['Get Transcript', 'transcript', 'Get a YouTube transcript'],
			['Get Video', 'video', 'Get a YouTube video'],
		],
	},
];

export const platforms = original.map((p) => ({ ...p, actions: [...p.actions] }));
const extraFields: INodeProperties[] = [];
for (const service of firstPages) {
	if (!/^[a-z][a-z0-9]*\.[a-z][a-z0-9_]*$/.test(service.id)) throw new Error('Invalid service ID');
	const [resource, operation] = service.id.split('.');
	if (resource === 'account' || ['balance', 'recover'].includes(operation))
		throw new Error('Reserved account operation');
	let platform = platforms.find((p) => p.value === resource);
	if (!platform) {
		platform = { name: service.platform, value: resource, actions: [] };
		platforms.push(platform);
	}
	if (platform.actions.some(([, id]) => id === operation)) throw new Error('Duplicate service ID');
	platform.actions.push([service.title, operation, 'Get ' + service.title]);
	for (const field of service.fields) {
		extraFields.push({
			displayName: field.label,
			name: field.name,
			type: 'string',
			default: '',
			required: true,
			displayOptions: { show: { resource: [resource], operation: [operation] } },
		});
	}
}

// Scope legacy fields by the original resource and operation together. A new
// search, feed or comments action need not accept URL, cursor or item count.
function legacyField(field: INodeProperties): INodeProperties[] {
	if (!firstPages.length) return [field];
	const { show, hide } = field.displayOptions ?? {};
	return original.flatMap(({ value, actions }) => {
		if (value === 'account' || (show?.resource && !show.resource.includes(value))) return [];
		const operations = actions
			.map(([, id]) => id)
			.filter(
				(id) => (!show?.operation || show.operation.includes(id)) && !hide?.operation?.includes(id),
			);
		return operations.length
			? [{ ...field, displayOptions: { show: { resource: [value], operation: operations } } }]
			: [];
	});
}

export const properties: INodeProperties[] = [
	{
		displayName: 'Resource',
		name: 'resource',
		type: 'options',
		noDataExpression: true,
		default: 'instagram',
		options: platforms.map(({ name, value }) => ({ name, value })),
	},
	...platforms.map(({ value: resource, actions }): INodeProperties => {
		const initialOperation = actions[0][1];
		return {
			displayName: 'Operation',
			name: 'operation',
			type: 'options',
			noDataExpression: true,
			displayOptions: { show: { resource: [resource] } },
			options: actions.map(([name, value, action]) => ({ name, value, action })),
			default: initialOperation,
		};
	}),
	...extraFields,
	...(
		[
			{
				displayName: 'URL',
				name: 'url',
				type: 'string',
				default: '',
				required: true,
				placeholder: 'https://www.instagram.com/instagram/',
				description: 'Public URL for the selected operation',
				displayOptions: { hide: { operation: ['search', 'recover', 'balance'] } },
			},
			{
				displayName: 'Search Query',
				name: 'query',
				type: 'string',
				required: true,
				default: '',
				placeholder: 'workflow automation',
				displayOptions: { show: { operation: ['search'] } },
			},
			{
				displayName: 'Max Items',
				name: 'maxItems',
				type: 'number',
				default: 12,
				typeOptions: { minValue: 1, maxValue: 30 },
				displayOptions: { show: { operation: ['feed'] } },
			},
			{
				displayName: 'Max Items',
				name: 'maxItems',
				type: 'number',
				default: 20,
				typeOptions: { minValue: 1, maxValue: 50 },
				displayOptions: { show: { operation: ['highlight'] } },
			},
			{
				displayName: 'Language',
				name: 'language',
				type: 'string',
				default: '',
				placeholder: 'en',
				description: 'Optional transcript language code',
				displayOptions: { show: { operation: ['transcript'] } },
			},
			{
				displayName: 'Cursor',
				name: 'cursor',
				type: 'string',
				default: '',
				description: 'Optional cursor returned by a previous page. Each request gets one page.',
				displayOptions: { show: { operation: ['comments', 'search'] } },
			},
			{
				displayName: 'Cursor',
				name: 'cursor',
				type: 'string',
				default: '',
				description: 'Optional cursor returned by a previous TikTok feed page',
				displayOptions: { show: { resource: ['tiktok'], operation: ['feed'] } },
			},
		] as INodeProperties[]
	).flatMap(legacyField),
	{
		displayName: 'Allow Paid Credits',
		name: 'allowPaidCredits',
		noDataExpression: true,
		type: 'boolean',
		default: false,
		description:
			'Whether to allow up to one purchased request credit per item when free calls run out. Requires a saved request key per item.',
		displayOptions: { hide: { resource: ['account'] } },
	},
	{
		displayName: 'Request Key',
		name: 'requestKey',
		type: 'string',
		default: '',
		placeholder: '={{ $json.requestKey }}',
		description:
			'Random 32–255 character key unique to this operation. Map a saved UUID for paid requests or retries. A single free attempt can leave this empty.',
		displayOptions: { hide: { resource: ['account'] } },
	},
	{
		displayName: 'Original Request Key',
		name: 'requestKey',
		type: 'string',
		default: '',
		required: true,
		description: 'Use the exact key from the original request. Recovery never runs a new request.',
		displayOptions: { show: { operation: ['recover'] } },
	},
];
