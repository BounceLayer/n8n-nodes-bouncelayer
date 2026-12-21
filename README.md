# n8n-nodes-bouncelayer

Verify email addresses inside your [n8n](https://n8n.io) workflows with [BounceLayer](https://bouncelayer.com). Check a new lead, form entry or sheet row before it reaches your CRM or email tool, and branch on the result.

No email is sent to anyone. Unknown results are free.

## Install

In n8n, open **Settings → Community Nodes → Install** and enter:

```
n8n-nodes-bouncelayer
```

Self-hosted n8n needs community nodes enabled. See n8n's [community nodes guide](https://docs.n8n.io/integrations/community-nodes/installation/).

## Credentials

1. Create a free account at [bouncelayer.com](https://bouncelayer.com) (300 free checks every month).
2. Open **Dashboard → API Keys** and create a key. It starts with `bl_live_`.
3. In n8n, add a **BounceLayer API** credential and paste the key. n8n tests it against your credit balance.

## Operations

| Resource | Operation | What it does | Cost |
|---|---|---|---|
| Email | Verify | Checks one address | Up to 1 credit. Unknown results are free; catch-all is free on paid plans |
| List | Start | Sends many addresses at once (comma, space or new line separated) | 1 credit held per address; unused credits come back when it ends |
| List | Get Status | Progress and counts | Free |
| List | Get Results | One item per address, with what to do and why | Free |
| Account | Get Credits | Credits left and used | Free |

`result.status` is one of `valid`, `invalid`, `catch_all`, `disposable`, `do_not_mail` or `unknown`. A typical workflow puts an **IF** node after **Verify** with `{{ $json.result.status }}` equals `valid`.

## Links

- [Setup guide](https://bouncelayer.com/integrations/n8n)
- [API reference](https://bouncelayer.com/docs)
- Support: support@bouncelayer.com

## License

MIT
