import type { INodeProperties } from 'n8n-workflow';

const show = { resource: ['email'] };

export const emailDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show },
		options: [
			{
				name: 'Verify',
				value: 'verify',
				action: 'Verify an email address',
				description:
					'Check one address. Uses up to 1 credit; unknown results are free.',
				routing: {
					request: {
						method: 'POST',
						url: '/verify/single',
						body: { email: '={{ $parameter.email.trim() }}' },
					},
				},
			},
		],
		default: 'verify',
	},
	{
		displayName: 'Email',
		name: 'email',
		type: 'string',
		placeholder: 'name@example.com',
		required: true,
		displayOptions: { show: { ...show, operation: ['verify'] } },
		default: '',
		description:
			'The address to check. The result is in result.status: valid, invalid, catch_all, disposable, do_not_mail or unknown.',
	},
];
