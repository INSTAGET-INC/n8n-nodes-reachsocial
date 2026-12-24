import type {
	IDataObject,
	IExecuteFunctions,
	IHttpRequestOptions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';
import {
	generateSecureToken,
	NodeApiError,
	NodeConnectionTypes,
	NodeOperationError,
} from 'n8n-workflow';
import { firstPages } from './firstPages';
import { platforms, properties } from './operations';

const account = 'https://reachsocial.dev/v1/account';

function prepare(ctx: IExecuteFunctions, i: number) {
	const param = (name: string) => ctx.getNodeParameter(name, i);
	const resource = param('resource');
	const operation = param('operation');
	const platform = platforms.find((p) => p.value === resource);
	const invalid = (message: string) =>
		new NodeOperationError(ctx.getNode(), message, { itemIndex: i });
	if (!platform?.actions.some(([, id]) => id === operation))
		throw invalid('Select a supported ReachSocial operation');
	const options: IHttpRequestOptions = {
		method: 'GET',
		headers: { 'X-ReachSocial-Client': 'n8n/0.3.0' },
		url: account + '/balance',
		json: true,
		timeout: 90000,
		disableFollowRedirect: true,
	};
	if (operation === 'balance') return { options, key: '' };
	const recover = operation === 'recover';
	const paid = !recover && param('allowPaidCredits') === true;
	const saved = param('requestKey');
	if (typeof saved !== 'string' || (saved && !/^[!-~]{32,255}$/.test(saved)))
		throw invalid(
			'Use a saved random request key of 32 to 255 printable ASCII characters without spaces',
		);
	if (!saved && (recover || paid || ctx.getNode().retryOnFail))
		throw invalid(
			'Map the original request key for recovery, or a saved UUID per new paid or retriable item',
		);
	const key = saved || generateSecureToken();
	options.method = 'POST';
	options.headers = {
		...options.headers,
		'Idempotency-Key': key,
		'X-Maximum-Credits': paid ? '1' : '0',
	};
	if (recover)
		return { key, options: { ...options, url: account + '/requests/recover', body: {} } };
	const input: IDataObject = {};
	const page = firstPages.find((p) => p.id === resource + '.' + operation);
	if (page) {
		for (const field of page.fields) {
			const value = param(field.name);
			// Match the catalog's Unicode word characters in hashtag fields.
			const pattern = field.pattern.replace('\\w', '\\p{L}\\p{N}_');
			if (
				typeof value !== 'string' ||
				!value.trim() ||
				Array.from(value).length > 160 ||
				!new RegExp('^(?:' + pattern + ')$', 'u').test(value)
			)
				throw invalid('Check the field ' + field.label);
			input[field.name] = value;
		}
		// n8n drops empty object bodies. The execute endpoint requires a JSON object.
		if (!page.fields.length) options.headers['Content-Type'] = 'application/json';
		const body = page.fields.length ? input : '{}';
		return { key, options: { ...options, url: account + '/execute/' + page.id, body } };
	}
	const field = operation === 'search' ? 'query' : 'url';
	const text = param(field);
	if (typeof text !== 'string' || !text.trim() || text.length > (field === 'query' ? 300 : 2048))
		throw invalid('Provide a valid public URL or search query for this operation');
	if (field === 'url' && !/^https?:\/\/[^\s/]+\/\S+$/i.test(text.trim()))
		throw invalid('Enter a public post or profile URL including the protocol');
	input[field] = text.trim();
	if (operation === 'feed' || operation === 'highlight') {
		const limit = param('maxItems');
		const max = operation === 'feed' ? 30 : 50;
		if (typeof limit !== 'number' || !Number.isInteger(limit) || limit < 1 || limit > max)
			throw invalid('Select a whole number of items within the allowed range');
		input.max_items = limit;
	}
	if (
		operation === 'search' ||
		operation === 'comments' ||
		(resource === 'tiktok' && operation === 'feed')
	) {
		const cursor = param('cursor');
		if (typeof cursor !== 'string' || cursor.length > 12000)
			throw invalid('Invalid pagination cursor');
		if (cursor) input.cursor = cursor;
	}
	if (operation === 'transcript') {
		const language = param('language');
		if (typeof language !== 'string' || language.length > 24)
			throw invalid('Invalid transcript language');
		if (language.trim()) input.language = language.trim();
	}
	return {
		key,
		options: { ...options, url: account + '/execute/' + resource + '.' + operation, body: input },
	};
}

export class ReachSocial implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'ReachSocial',
		name: 'reachSocial',
		icon: { light: 'file:reachsocial.svg', dark: 'file:reachsocial.dark.svg' },
		usableAsTool: true,
		group: ['input'],
		version: 1,
		subtitle: '={{$parameter["resource"] + ": " + $parameter["operation"]}}',
		description: 'Retrieve normalized public social data with ReachSocial',
		defaults: { name: 'ReachSocial' },
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'reachSocialApi', required: true }],
		properties,
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const output: INodeExecutionData[] = [];
		const items = this.getInputData();
		const used = new Set<string>();
		for (let i = 0; i < items.length; i++) {
			const pairedItem = { item: i };
			let key = '';
			try {
				const request = prepare(this, i);
				key = request.key;
				if (key && used.has(key))
					throw new NodeOperationError(
						this.getNode(),
						'Map a different request key for each item',
						{ itemIndex: i },
					);
				if (key) used.add(key);
				const result: IDataObject = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'reachSocialApi',
					request.options,
				);
				output.push({ json: key ? { ...result, requestKey: key } : result, pairedItem });
			} catch (error) {
				const local = error instanceof NodeOperationError;
				const code = Number(error?.httpCode ?? error?.statusCode ?? error?.response?.status);
				const status =
					Number.isInteger(code) && code >= 400 && code < 600 ? ' (HTTP ' + code + ')' : '';
				const hint: Record<number, string> = {
					401: 'Check your ReachSocial API key in Credentials.',
					402: 'Check Account → Get Balance. Paid credits require explicit consent.',
					403: 'Check the API key scope and spending limits.',
					422: 'Check the public URL or search query and operation inputs.',
					429: 'The request limit was reached.',
					503: 'The service is temporarily unavailable.',
				};
				const message = local
					? error.message
					: 'ReachSocial request failed' +
						status +
						'. ' +
						(hint[code] ? hint[code] + ' ' : '') +
						(key
							? 'Use Account → Recover Request with the original key ' +
								key +
								' before trying a new request.'
							: 'Check the ReachSocial API credential.');
				if (this.continueOnFail()) {
					output.push({
						json: { error: message, ...(key ? { requestKey: key } : {}) },
						pairedItem,
					});
					continue;
				}
				if (local) throw new NodeOperationError(this.getNode(), message, { itemIndex: i });
				throw new NodeApiError(this.getNode(), { message }, { message, itemIndex: i });
			}
		}
		return [output];
	}
}
