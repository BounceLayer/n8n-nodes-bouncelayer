import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class BounceLayerApi implements ICredentialType {
	name = 'bounceLayerApi';

	displayName = 'BounceLayer API';

	icon: Icon = { light: 'file:bouncelayer.svg', dark: 'file:bouncelayer.dark.svg' };

	documentationUrl = 'https://bouncelayer.com/integrations/n8n';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description:
				'Create a key at bouncelayer.com/dashboard/api-keys. It starts with bl_live_.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'X-API-Key': '={{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.bouncelayer.com/api/v1',
			url: '/credits',
		},
	};
}
