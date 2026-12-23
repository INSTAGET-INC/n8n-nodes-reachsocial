import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class ReachSocialApi implements ICredentialType {
	name = 'reachSocialApi';
	displayName = 'ReachSocial API';
	documentationUrl = 'https://github.com/INSTAGET-INC/n8n-nodes-reachsocial#credentials';
	icon = 'file:../nodes/ReachSocial/reachsocial.svg' as const;
	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description:
				'Create an account API key in the ReachSocial workspace. Enter the key without the Bearer prefix.',
		},
	];
	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: { headers: { Authorization: '=Bearer {{$credentials.apiKey}}' } },
	};
	test: ICredentialTestRequest = {
		request: {
			headers: { 'X-ReachSocial-Client': 'n8n/0.2.0', 'X-ReachSocial-Event': 'credential-check' },
			baseURL: 'https://reachsocial.dev',
			url: '/v1/account/balance',
			method: 'GET',
		},
	};
}
