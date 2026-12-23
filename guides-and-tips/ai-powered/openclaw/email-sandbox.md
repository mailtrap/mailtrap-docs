---
description: >-
  Install the Mailtrap plugin for OpenClaw from ClawHub and test your agent's
  email safely in Email Sandbox.
layout:
  width: default
  title:
    visible: true
  description:
    visible: true
  tableOfContents:
    visible: true
  outline:
    visible: true
  pagination:
    visible: true
  metadata:
    visible: true
  tags:
    visible: true
  actions:
    visible: true
  anchors:
    visible: true
---

# Test OpenClaw emails with Email Sandbox

When talking about [OpenClaw](https://openclaw.ai/) and security, people often mention API access, file permissions, network restrictions, and similar. However, email seems to be often overlooked in this discussion.

At first glance, emails are just another integration. But unlike internal actions, once a message leaves OpenClaw, sensitive information is already in the hands of the attacker.

This guide shows you how to install the Mailtrap plugin for OpenClaw and connect it to [Email Sandbox](https://mailtrap.io/email-sandbox/), so your agent can **send emails safely to a sandbox** inbox instead of real recipients. This way, you will give your AI agents the capability to:

* **Route agent email to Email Sandbox**: Install one plugin, add your credentials, and your agent's test emails go to your Email Sandbox.
* **Inspect via UI or API**: Review emails in Mailtrap's web interface or fetch them programmatically before you move to production.
* **Keep real recipients safe**: With an API token limited to your Sandbox, the agent's emails stay contained within the Sandbox.

**Note**: Email Sandbox has its own plans, separate from sending. An agent fills a Sandbox fast, so for regular testing choose Basic (500 test emails a month), Team (5,000 a month, up to 5 Sandboxes) or Business (50,000 a month, up to 50 Sandboxes). The Free plan keeps only 10 emails in a single Sandbox. See [Pricing Plans](https://docs.mailtrap.io/account-and-organization/billing/plans).

### Why use Email Sandbox with OpenClaw?

Giving an AI agent email access means enabling it to communicate with the outside world on your behalf. So, for instance, a misinterpreted instruction or a prompt injection attack could send emails you never intended, including ones containing sensitive information.

The community has already seen warning signs:

{% tabs %}
{% tab title="Unintended sends" %}
A user's OpenClaw discovered an insurance rejection email, drafted a rebuttal citing policy language, and sent it **without explicit permission**. "My @openclaw accidentally started a fight with Lemonade Insurance," he tweeted. "I ignored the draft, and he sent it for me."

**Source**: [Twitter (@Hormold)](https://x.com/Hormold/status/2011133394764382583)
{% endtab %}

{% tab title="Message floods" %}
After connecting OpenClaw to iMessage, one user's agent got stuck in a loop and **sent 500+ messages** to his wife and random contacts. He had to pull the power cord to stop it.

**Source**: [Chris Boyd](https://chrisboyd.me/blog/openclaw-meltdown/)
{% endtab %}

{% tab title="Prompt injection via email" %}
Security researchers sent an email containing hidden instructions to an OpenClaw inbox. When the agent checked mail, it **handed over a private key** from the machine with no prompts or confirmations.

**Source**: [Kaspersky](https://www.kaspersky.com/blog/openclaw-vulnerabilities-exposed/55263/)
{% endtab %}
{% endtabs %}

**How Email Sandbox helps**: With an API token limited to your Sandbox, your agent "sends" emails normally, but instead of reaching real recipients, they land in your Mailtrap Sandbox, where you can inspect them safely.

### How to connect Email Sandbox to OpenClaw

Before we begin, make sure you have:

* OpenClaw 2026.11.1 or later, [installed and running](https://docs.openclaw.ai/)
* A free [Mailtrap account](https://mailtrap.io/) in the Global region. The plugin doesn't work with [EU accounts](https://docs.mailtrap.io/general/eu-data-residency) (`eu.mailtrap.io`) yet.
* A [Mailtrap API token](https://docs.mailtrap.io/general/api-tokens), your Mailtrap account ID and a Sandbox ID

### Getting your Mailtrap credentials

{% stepper %}
{% step %}
Log in to your Mailtrap account.
{% endstep %}

{% step %}
Go to **Settings** → **API Tokens**, and create a new key. To keep the agent in the Sandbox, give the token **Admin** access to your Sandbox only.

<div align="left" data-with-frame="true"><figure><img src="../../.gitbook/assets/G4-credentials-sandbox-only-token.png" alt="" width="375"><figcaption></figcaption></figure></div>
{% endstep %}

{% step %}
Navigate to **Sandboxes** and select your inbox (or create a new one).

<div align="left" data-with-frame="true"><figure><img src="../../.gitbook/assets/Screenshot 2026-12-22 at 19.45.26 (1).png" alt=""><figcaption></figcaption></figure></div>
{% endstep %}

{% step %}
Note your **Sandbox ID** from the URL bar.

<div align="left" data-with-frame="true"><figure><img src="../../.gitbook/assets/Screenshot 2026-12-22 at 19.49.28.png" alt=""><figcaption></figcaption></figure></div>
{% endstep %}

{% step %}
Go to **Settings** → **Account Settings** → **Account Details** and note your **Account ID.**

<div align="left" data-with-frame="true"><figure><img src="../../.gitbook/assets/Screenshot 2026-12-22 at 19.46.42.png" alt=""><figcaption></figcaption></figure></div>
{% endstep %}
{% endstepper %}

### Step 1. Install the Mailtrap plugin from ClawHub

The Mailtrap plugin for OpenClaw is published on [ClawHub](https://clawhub.ai/mailtrap/plugins/mailtrap). It adds Mailtrap's agent skills and the Mailtrap MCP server, so your agent can start sending to the Sandbox right away.

To install it, simply run:

```bash
openclaw plugins install clawhub:@mailtrap/openclaw
openclaw plugins enable mailtrap
```

{% hint style="info" %}
In scripts, Docker and CI, add `--accept-capabilities` to the install command.
{% endhint %}

### Step 2. Add the Mailtrap credentials

Next, add your credentials to `~/.openclaw/.env`:

```bash
MAILTRAP_API_TOKEN=your-api-token
MAILTRAP_ACCOUNT_ID=your-account-id
MAILTRAP_SANDBOX_ID=your-sandbox-id
```

`MAILTRAP_SANDBOX_ID` tells the agent which Sandbox to use by default. Then, restart the gateway:

```bash
openclaw gateway restart
```

{% hint style="info" %}
The plugin reads only these three values from that file. If you run OpenClaw with a custom `OPENCLAW_STATE_DIR` or `OPENCLAW_HOME`, follow the `mcp.servers.mailtrap` setup in the [plugin README](https://github.com/mailtrap/mailtrap-openclaw#fallback-mcpserversmailtrap) instead.
{% endhint %}

### Step 3. Verify the integration

First, check that the plugin and its skills are loaded:

```bash
openclaw plugins inspect mailtrap --runtime
openclaw skills list
```

The first command should show the plugin as `loaded` and list the `mailtrap` MCP server. On newer OpenClaw versions, you'll see `CLI status: loaded` and `Gateway status: active` instead of `Status: loaded`. The second command should show the Mailtrap skills as `ready`.

Then, ask your agent to send a test email to your Sandbox with a prompt like this one:

```bash
Send a test email to my Mailtrap Sandbox and show me the newest message there.
```

For example, here's an email AI tried to send for us in our Sandbox:

<div align="left" data-with-frame="true"><figure><img src="../../.gitbook/assets/G1-step3-sandbox-email.png" alt=""><figcaption></figcaption></figure></div>

The email never left Sandbox and no real recipient received it.

#### More prompt examples

Inspect Sandbox messages:

```bash
Show me the last 5 emails in my Mailtrap Sandbox.
```

Check your Sandboxes:

```bash
List my Mailtrap Sandboxes and show how many messages each one has.
```

<div align="left" data-with-frame="true"><figure><img src="../../.gitbook/assets/G3-step3-list-sandboxes.png" alt=""><figcaption></figcaption></figure></div>

### What else can the Mailtrap plugin do?

Besides the Sandbox, the plugin gives your agent the rest of Mailtrap through the [Mailtrap MCP server](https://www.npmjs.com/package/mcp-mailtrap) and [Mailtrap's agent skills](https://github.com/mailtrap/mailtrap-skills):

* **Sending**: live email through the Email API, including templates, plus email logs.
* **Templates**: create, update and delete email templates.
* **Contacts**: manage contacts, contact lists and fields.
* **Inbound email**: create Inbound inboxes, read their messages, and reply to or forward them.
* **Account setup**: sending domains, suppressions and webhooks.
* **Campaigns and account access**: email campaigns, statistics, API tokens and permissions.

The agent can do anything its API token allows, including sending to real recipients. Limit the token to what the agent needs, and keep testing in the Sandbox until you trust its behavior.

### Troubleshooting

{% tabs %}
{% tab title="Email not appearing in Sandbox" %}
If no emails are landing in your Sandbox:

1. Verify your `MAILTRAP_API_TOKEN` is correct.
2. Check that `MAILTRAP_SANDBOX_ID` matches your Sandbox.
3. Ensure the variables are in `~/.openclaw/.env`, then restart the gateway with `openclaw gateway restart`.
4. Run `openclaw logs` and look for errors from the `mailtrap` MCP server.
{% endtab %}

{% tab title="Authentication errors" %}
If you see a 401 or 403 error:

1. Regenerate your API token in Mailtrap.
2. Update `MAILTRAP_API_TOKEN` in `~/.openclaw/.env`.
3. Restart the gateway with `openclaw gateway restart`.
{% endtab %}

{% tab title="Plugin not loaded" %}
If `openclaw plugins inspect mailtrap --runtime` doesn't show the plugin as `loaded`, or shows a `Gateway status` other than `active`:

1. Check that you run OpenClaw 2026.11.1 or later.
2. Run `openclaw plugins enable mailtrap`, then `openclaw gateway restart`.
{% endtab %}
{% endtabs %}

For more information and details on Email Sandbox and OpenClaw, feel free to consult the official documentation:

* [OpenClaw Documentation](https://docs.openclaw.ai/)
* [OpenClaw GitHub Repository](https://github.com/openclaw/openclaw)
* [Mailtrap plugin for OpenClaw on ClawHub](https://clawhub.ai/mailtrap/plugins/mailtrap)
* [Mailtrap plugin for OpenClaw source code (GitHub)](https://github.com/mailtrap/mailtrap-openclaw)
* [Mailtrap API Documentation](https://api-docs.mailtrap.io/)
* [Mailtrap Sandbox API - Send Email](https://api-docs.mailtrap.io/docs/mailtrap-api-docs/bcf61cdc1547e-send-email-including-templates)

### What's next

Once you've verified the integration works, you can:

* **Iterate on your workflows**: Build automations that involve email, and test them with an API token limited to your Sandbox, so that nothing goes out accidentally.
* **Review agent behavior**: Check what emails your agent attempts to send before trusting it with real email.
* **Move on to production**: When you're confident in your agent's email behavior, give its API token access to your sending domain so it can send real email through Mailtrap's Email API.
