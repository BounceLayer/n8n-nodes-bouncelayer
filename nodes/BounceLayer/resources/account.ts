import type { INodeProperties } from 'n8n-workflow';

export const accountDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['account'] } },
		options: [
			{
				name: 'Get Credits',
				value: 'getCredits',
				action: 'Get your credit balance',
				description: 'Credits left and credits used. Free.',
				routing: { request: { method: 'GET', url: '/credits' } },
			},
		],
		default: 'getCredits',
	},
];
