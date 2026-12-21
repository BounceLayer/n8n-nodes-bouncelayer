import type { INodeProperties } from 'n8n-workflow';

const show = { resource: ['list'] };

export const listDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show },
		options: [
			{
				name: 'Start',
				value: 'start',
				action: 'Start checking a list',
				description:
					'Send many addresses at once. One credit is held per address and unused credits come back when it ends.',
				routing: {
					request: {
						method: 'POST',
						url: '/verify/bulk',
						body: {
							emails:
								'={{ String($parameter.emails).split(/[\\s,;]+/).map(e => e.trim()).filter(e => e) }}',
							filename: '={{ $parameter.listName || undefined }}',
						},
					},
				},
			},
			{
				name: 'Get Status',
				value: 'getStatus',
				action: 'Get the status of a list',
				description: 'Progress and counts for a list. Free.',
				routing: {
					request: {
						method: 'GET',
						url: '=/verify/bulk/{{ encodeURIComponent($parameter.jobId) }}',
					},
				},
			},
			{
				name: 'Get Results',
				value: 'getResults',
				action: 'Get the results of a list',
				description: 'One item per address, with what to do and why. Free.',
				routing: {
					request: {
						method: 'GET',
						url: '=/verify/bulk/{{ encodeURIComponent($parameter.jobId) }}/results',
						qs: {
							filter: '={{ $parameter.filter }}',
							limit: '={{ $parameter.limit }}',
							offset: '={{ $parameter.offset }}',
						},
					},
					output: {
						postReceive: [{ type: 'rootProperty', properties: { property: 'items' } }],
					},
				},
			},
		],
		default: 'start',
	},
	{
		displayName: 'Emails',
		name: 'emails',
		type: 'string',
		typeOptions: { rows: 4 },
		required: true,
		displayOptions: { show: { ...show, operation: ['start'] } },
		default: '',
		placeholder: 'a@example.com, b@example.com',
		description: 'Addresses separated by commas, spaces or new lines',
	},
	{
		displayName: 'List Name',
		name: 'listName',
		type: 'string',
		displayOptions: { show: { ...show, operation: ['start'] } },
		default: '',
		description: 'Optional name shown in your BounceLayer dashboard',
	},
	{
		displayName: 'List ID',
		name: 'jobId',
		type: 'string',
		required: true,
		displayOptions: { show: { ...show, operation: ['getStatus', 'getResults'] } },
		default: '',
		description: 'The job_id returned by Start',
	},
	{
		displayName: 'Filter',
		name: 'filter',
		type: 'options',
		displayOptions: { show: { ...show, operation: ['getResults'] } },
		options: [
			{ name: 'All', value: 'all' },
			{ name: 'Catch-All', value: 'catch_all' },
			{ name: 'Disposable', value: 'disposable' },
			{ name: 'Do Not Mail', value: 'do_not_mail' },
			{ name: 'Invalid', value: 'invalid' },
			{ name: 'Unknown', value: 'unknown' },
			{ name: 'Valid', value: 'valid' },
		],
		default: 'all',
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 200 },
		displayOptions: { show: { ...show, operation: ['getResults'] } },
		default: 50,
		description: 'Max number of results to return',
	},
	{
		displayName: 'Offset',
		name: 'offset',
		type: 'number',
		typeOptions: { minValue: 0 },
		displayOptions: { show: { ...show, operation: ['getResults'] } },
		default: 0,
		description: 'How many results to skip, for the next page',
	},
];
