---
title: Vercel AI SDK
description: >-
  Give AI SDK agents email with Mailtrap tools: send emails, test them in Email
  Sandbox, and read and reply to inbound email.
---

# Vercel AI SDK

[`mailtrap-ai-sdk`](https://www.npmjs.com/package/mailtrap-ai-sdk) is a set of ready-made tools for the [Vercel AI SDK](https://ai-sdk.dev). Add them to `generateText` or `streamText`, and your agent can send email through Mailtrap, test it in Email Sandbox, and read and answer email that arrives through Inbound Email.

The tools work with any model the AI SDK supports, and in any Node.js app (Next.js, a server, a background job).

<a href="https://github.com/mailtrap/mailtrap-ai-sdk" class="button primary">mailtrap-ai-sdk on GitHub</a>

## What your agent can do

| Tool                    | What it does                                                                |
| ----------------------- | --------------------------------------------------------------------------- |
| `sendEmail`             | Sends an email with a subject and a text and/or HTML body                   |
| `sendTemplateEmail`     | Sends an email from one of your Mailtrap templates, with template variables |
| `sendSandboxEmail`      | Sends a test email to your Email Sandbox instead of the recipients          |
| `listInboundInboxes`    | Lists your Inbound Email inboxes                                            |
| `listInboundThreads`    | Lists conversation threads in an inbox, with optional search                |
| `listInboundMessages`   | Lists received emails in an inbox                                           |
| `getInboundThread`      | Reads a whole conversation                                                  |
| `getInboundMessage`     | Reads one received email                                                    |
| `replyToInboundMessage` | Replies to a received email in its thread                                   |

## Set up

{% stepper %}
{% step %}
### Get an API token

In Mailtrap, go to **Settings** → [**API Tokens**](https://app.gitbook.com/s/S3xyr7ba7aGO19rc8dSK/general/api-tokens) and create a token with access to what your agent needs: your sending domain for the send tools, your sandbox for `sendSandboxEmail`, and your Inbound Email inboxes for the inbound tools.

To send email, [verify your sending domain](https://app.gitbook.com/s/S3xyr7ba7aGO19rc8dSK/general/sending-domain) first: the sender address must be on it.
{% endstep %}

{% step %}
### Install the package

{% tabs %}
{% tab title="npm" %}
```bash
npm install mailtrap-ai-sdk ai zod
```
{% endtab %}

{% tab title="pnpm" %}
```bash
pnpm add mailtrap-ai-sdk ai zod
```
{% endtab %}

{% tab title="yarn" %}
```bash
yarn add mailtrap-ai-sdk ai zod
```
{% endtab %}

{% tab title="bun" %}
```bash
bun add mailtrap-ai-sdk ai zod
```
{% endtab %}
{% endtabs %}

It needs Node.js 22 or later and AI SDK 6 or 7. The examples on this page use AI SDK 7; on AI SDK 6, write `stopWhen: stepCountIs(5)`.
{% endstep %}

{% step %}
### Set environment variables

```bash
MAILTRAP_API_TOKEN=your-api-token
DEFAULT_FROM_EMAIL=hello@your-domain.com
MAILTRAP_SANDBOX_ID=1234567   # only for sendSandboxEmail
```

The examples on this page use a model from the Vercel AI Gateway, which needs `AI_GATEWAY_API_KEY`. To use another provider, pass its model instead.
{% endstep %}

{% step %}
### Give the tools to your agent

```typescript
import { generateText, isStepCount } from "ai";
import { mailtrapTools } from "mailtrap-ai-sdk";

const { text } = await generateText({
  model: "openai/gpt-6-luna",
  tools: mailtrapTools(),
  stopWhen: isStepCount(5),
  prompt: "Send a welcome email to jane@example.com and tell her about our free trial.",
});

console.log(text);
```
{% endstep %}
{% endstepper %}

## Test in Email Sandbox first

While you build, give your agent `sendSandboxEmail` under the name `sendEmail`. The emails it sends land in your [Email Sandbox](https://app.gitbook.com/s/S3xyr7ba7aGO19rc8dSK/getting-started/email-sandbox), where you can check the content, HTML and spam score, and no one receives them.

```typescript
import { sendSandboxEmail } from "mailtrap-ai-sdk";

const tools = { sendEmail: sendSandboxEmail() };
```

## Answer email with an agent

With Inbound Email, your agent can read incoming email and reply in the same thread. Limit the tools to one inbox with `inboxId`:

```typescript
import { generateText, isStepCount } from "ai";
import { mailtrapInboundTools } from "mailtrap-ai-sdk";

const { text } = await generateText({
  model: "openai/gpt-6-luna",
  tools: mailtrapInboundTools({ inboxId: 42 }),
  toolApproval: { replyToInboundMessage: "user-approval" },
  stopWhen: isStepCount(5),
  prompt: "Read the most recent thread and reply to the customer's question.",
});
```

To run the agent whenever an email arrives, call it from an [Inbound Email webhook](https://app.gitbook.com/s/S3xyr7ba7aGO19rc8dSK/inbound-email/webhooks) handler.

{% hint style="warning" %}
Email from outside your company can contain text written to steer your agent. Give the agent only the tools it needs, and require approval for replies, as in the example above.
{% endhint %}

## Approve emails before they're sent

`sendEmail`, `sendTemplateEmail` and `replyToInboundMessage` deliver real email. To have a person approve each one, use the AI SDK's tool approval:

```typescript
const result = await generateText({
  model,
  tools: mailtrapTools(),
  toolApproval: {
    sendEmail: "user-approval",
    sendTemplateEmail: "user-approval",
    replyToInboundMessage: "user-approval",
  },
  prompt,
});
```

The call then returns the approval requests instead of sending; see [Tool approvals](https://ai-sdk.dev/docs/agents/tool-approvals) in the AI SDK docs for handling them. On AI SDK 6, set `needsApproval: true` on those tools instead. See the [package README](https://github.com/mailtrap/mailtrap-ai-sdk#approve-emails-before-they-go-out).

## Configuration

Pass options to `mailtrapTools()`, `mailtrapSendingTools()`, `mailtrapInboundTools()` or to a single tool:

| Option            | Environment variable  | Description                                                                                                           |
| ----------------- | --------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `token`           | `MAILTRAP_API_TOKEN`  | API token                                                                                                             |
| `from`            | `DEFAULT_FROM_EMAIL`  | Sender for the send tools, as an address or `{ email, name }`. When set, the model can't choose another; when not set, the model must pass one |
| `sandboxId`       | `MAILTRAP_SANDBOX_ID` | Sandbox for `sendSandboxEmail`                                                                                        |
| `inboxId`         |                       | Limits the inbound tools to one inbox and leaves out `listInboundInboxes`                                             |
| `maxBodyLength`   |                       | Longest email body returned to the model (default 20 000 characters)                                                  |
| `maxThreadLength` |                       | Most body text returned for a whole thread (default 40 000 characters)                                                |

For the full reference, see the [package README](https://github.com/mailtrap/mailtrap-ai-sdk#readme).

## Related

* [MCP Server](https://app.gitbook.com/s/S3xyr7ba7aGO19rc8dSK/for-ai-agents/tools/mcp-server): Mailtrap tools for MCP clients such as Claude, Cursor and VS Code
* [Node.js SDK](../../sdk/nodejs-integration.md): send email from your own code, without an agent
* [Vercel Connect](connect.md): supply the Mailtrap API token to your Vercel app at runtime
