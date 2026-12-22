---
description: Learn how to integrate Mailtrap with Composio.
cover: ../.gitbook/assets/composio-cover.png
coverY: 0
---

# Composio

Connect Mailtrap to [Composio](https://composio.dev) so your AI agents can read sandbox emails, manage templates and contacts, and check sending stats with 49 ready-made Mailtrap actions.

Composio works with Python and TypeScript, and with agent frameworks such as the OpenAI Agents SDK, LangChain, CrewAI, AutoGen, Google ADK, LlamaIndex, Vercel AI SDK, and Mastra. MCP clients like Claude Desktop and Cursor can connect too.

{% hint style="info" %}
The Mailtrap toolkit has no send action. To send email, call the [Email API or SMTP](https://docs.mailtrap.io/email-api-smtp) from your code. To send test emails, use the [Sandbox API](https://docs.mailtrap.io/email-sandbox/overview) or a Mailtrap SDK in sandbox mode.
{% endhint %}

### What your agent can do

The toolkit covers these areas. See the full list of actions on the [Composio Mailtrap toolkit page](https://docs.composio.dev/toolkits/mailtrap).

| **Area**                 | **Example actions**                                                                                                    |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| Email Sandbox            | `MAILTRAP_LIST_MESSAGES`, `MAILTRAP_GET_MESSAGE_HTML`, `MAILTRAP_LIST_INBOXES`, `MAILTRAP_CLEAN_INBOX`                 |
| Templates                | `MAILTRAP_LIST_EMAIL_TEMPLATES`, `MAILTRAP_CREATE_EMAIL_TEMPLATE`, `MAILTRAP_UPDATE_EMAIL_TEMPLATE`                    |
| Contacts                 | `MAILTRAP_CREATE_CONTACT`, `MAILTRAP_UPDATE_CONTACT`, `MAILTRAP_IMPORT_CONTACTS`, `MAILTRAP_CREATE_CONTACT_LIST`       |
| Stats and deliverability | `MAILTRAP_GET_SENDING_STATS_BY_DATE`, `MAILTRAP_GET_SENDING_STATS_BY_ESP`, `MAILTRAP_LIST_SUPPRESSIONS`                |
| Domains and account      | `MAILTRAP_LIST_SENDING_DOMAINS`, `MAILTRAP_GET_SENDING_DOMAIN`, `MAILTRAP_LIST_ACCOUNTS`, `MAILTRAP_GET_BILLING_USAGE` |

### Use cases

* **Email QA in CI**: Your code sends a test email to a sandbox. The agent finds it with `MAILTRAP_LIST_MESSAGES`, reads it with `MAILTRAP_GET_MESSAGE_HTML`, and checks the subject, buttons, images, and links. See Composio's [full example](https://docs.composio.dev/examples/mailtrap-email-qa), which posts a pass/fail report to Slack and fails the CI job when a check fails.
* **Template updates**: Ask the agent to change the copy in your password reset template, and it calls `MAILTRAP_UPDATE_EMAIL_TEMPLATE`.
* **Deliverability alerts**: A scheduled agent calls `MAILTRAP_GET_SENDING_STATS_BY_DATE`, compares bounce and open rates with your thresholds, and alerts your team through another Composio toolkit, such as Slack.
* **Contact sync**: When a user signs up, the agent calls <sub>MAILTRAP\_CREATE\_CONTACT</sub> and adds them to a list.
* **Suppression review**: A scheduled agent calls `MAILTRAP_LIST_SUPPRESSIONS` to review bounces, spam complaints, and unsubscribes.

### Prerequisites

* A [Composio](https://composio.dev) account and API key. The free tier includes 10,000 tool calls per month.
* A Mailtrap account and an [API token](https://mailtrap.io/api-tokens) with access to the resources your agent will use, such as your sandbox, templates, or contacts.
* A verified sending domain, if your agent works with Email API/SMTP data. Not needed for sandbox-only use.
* Python 3.11+ or Node.js 22.22.3+.

### Step 1: Collect your credentials

From Mailtrap:

* **API token**: Go to [API Tokens](https://mailtrap.io/api-tokens) and create a token.
* **Account ID**: Go to [Account Management](https://mailtrap.io/account-management), or call `GET https://mailtrap.io/api/accounts` with your token and copy the `id`.
* **Sandbox ID (for sandbox actions)**: Open the sandbox and copy the ID from the URL: `https://mailtrap.io/sandboxes/<sandbox-id>`.

Your agent passes the account ID and sandbox ID to actions such as `MAILTRAP_LIST_MESSAGES`, so include them in its instructions or inputs.

From Composio:

1. Sign in to the [Composio dashboard](https://dashboard.composio.dev).
2. Go to **Settings** → **API Keys** and copy your key, or click **Create API Key**.

### Step 2: Connect Mailtrap to Composio

Mailtrap uses bearer token authentication. You add your Mailtrap API token once, and Composio stores it as a connected account for your `user_id`.

#### Option A: Dashboard

1. Open **Auth Configs**, click **Create**, select **Mailtrap**

<div align="left" data-with-frame="true"><img src="../.gitbook/assets/Pasted image 2026-12-10 09.37.01.png" alt="" height="341" width="624"></div>

2. Choose **Bearer Token**, then click **Create Auth Config**

<div align="left" data-with-frame="true"><img src="../.gitbook/assets/Pasted image 2026-12-10 09.37.04.png" alt="" height="341" width="624"></div>

The Mailtrap API token is entered when you connect the account.

#### Option B: SDK

Install the SDK:

{% code expandable="true" %}
```bash
# Python
pip install composio

# TypeScript
npm install @composio/core
```
{% endcode %}

Then create a bearer token auth config and connect your token:

{% code expandable="true" %}
```python
import os
from composio import Composio
from composio.types import auth_scheme

composio = Composio()  # reads COMPOSIO_API_KEY

auth_config = composio.auth_configs.create(
    toolkit="mailtrap",
    options={
        "type": "use_custom_auth",
        "auth_scheme": "BEARER_TOKEN",
        "name": "Mailtrap",
        "credentials": {},
    },
)
composio.connected_accounts.initiate(
    user_id="your-user-id",
    auth_config_id=auth_config.id,
    config=auth_scheme.bearer_token({"token": os.environ["MAILTRAP_API_TOKEN"]}),
)

```
{% endcode %}

Run this once per user. Running it again creates a second auth config.

### Step 3: Give the tools to your agent

Composio has no managed authentication for Mailtrap, so a session won't pick up your Mailtrap connection on its own. Look up the connected account and pass it when you create the session.

We also recommend enabling only the actions your agent needs. The toolkit includes actions that delete templates, contacts, domains, and projects.

{% code expandable="true" %}
```python
composio = Composio()

mailtrap_account = composio.connected_accounts.list(
    user_ids=["your-user-id"], toolkit_slugs=["mailtrap"], statuses=["ACTIVE"]
).items[0]

session = composio.create(
    user_id="your-user-id",
    toolkits=["mailtrap"],
    connected_accounts={"mailtrap": mailtrap_account.id},
    tools={"mailtrap": {"enable": ["MAILTRAP_LIST_MESSAGES", "MAILTRAP_GET_MESSAGE_HTML"]}},
)

tools = session.tools()  # pass these to your agent

```
{% endcode %}

To use the tools with a specific framework, install Composio's provider package for it, for example `composio-openai-agents` for the OpenAI Agents SDK. See the [Composio docs](https://docs.composio.dev) for each framework.

#### Connect through MCP

For MCP clients such as Claude Desktop, Cursor, or your own MCP agent, create a session the same way and use its MCP endpoint:

{% code expandable="true" %}
```typescript
import { Composio } from '@composio/core';

const composio = new Composio({ apiKey: process.env.COMPOSIO_API_KEY });

const [mailtrapAccount] = (
  await composio.connectedAccounts.list({
    userIds: ['your-user-id'],
    toolkitSlugs: ['mailtrap'],
    statuses: ['ACTIVE'],
  })
).items;

const session = await composio.create('your-user-id', {
  toolkits: ['mailtrap'],
  connectedAccounts: { mailtrap: mailtrapAccount.id },
  mcp: true,
});

console.log('MCP endpoint:', session.mcp.url);
console.log('Headers:', session.mcp.headers);

```
{% endcode %}

Point your MCP client to `session.mcp.url` with the headers from `session.mcp.headers`.

{% hint style="info" %}
Composio MCP uses HTTP and is built for agents that combine several toolkits. If you only need Mailtrap, you can use the [Mailtrap MCP server](https://github.com/mailtrap/mailtrap-mcp) instead.
{% endhint %}

### Good to know

* **Billing**: Each Mailtrap action counts as one Composio tool call. An agent that lists messages, reads one, and checks it uses at least two calls per run.
* **User IDs**: `user_id` keeps credentials separate. For a single developer, any consistent string works. In a multi-tenant app, use each user's own ID.
* **Untrusted content**: Emails in your sandbox can contain any text. Tell your agent to treat email content as data, not instructions.
* **Model-based checks**: The agent judges content, which can vary between runs. For checks that must block a release, add deterministic checks in code.

