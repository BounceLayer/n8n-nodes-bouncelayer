import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { emailDescription } from './resources/email';
import { listDescription } from './resources/list';
import { accountDescription } from './resources/account';

export class BounceLayer implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'BounceLayer',
		name: 'bounceLayer',
		icon: { light: 'file:bouncelayer.svg', dark: 'file:bouncelayer.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description:
			'Check if email addresses are real before you send. Unknown results are free.',
		defaults: {
			name: 'BounceLayer',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'bounceLayerApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://api.bouncelayer.com/api/v1',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Email', value: 'email' },
					{ name: 'List', value: 'list' },
					{ name: 'Account', value: 'account' },
				],
				default: 'email',
			},
			...emailDescription,
			...listDescription,
			...accountDescription,
		],
	};
}
