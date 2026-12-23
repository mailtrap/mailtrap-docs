---
keywords:
  - OpenClaw email channel
  - email an AI agent
  - AI agent email address
  - Mailtrap Inbound
  - OpenClaw plugin
  - ClawHub
description: Let people email your AI agent through Mailtrap Inbound.
tagTitle: 'OpenClaw Email Channel: Email Your AI Agent'
---

# OpenClaw email channel

With the email channel of the Mailtrap plugin for OpenClaw, your agent gets its own email address. Someone writes to your [Mailtrap Inbound](https://docs.mailtrap.io/inbound-email/overview) inbox, the agent reads the message and its attachments, and it replies in the same thread. When they reply back, the agent picks up the same conversation.

In this guide, you'll learn how to:

* [Install the plugin and connect it to an Inbound inbox](email-channel.md#step-1-install-the-mailtrap-plugin-from-clawhub)
* [Send your first email to the agent](email-channel.md#step-4-send-a-test-email)
* [Receive mail instantly with a webhook](email-channel.md#optional-receive-mail-by-webhook-instead-of-polling)
* [Keep the agent safe while it answers email](email-channel.md#security)

**Note**: The email channel runs on Email Live Sending, which includes Inbound Email. Received emails and the agent's replies both count toward your monthly quota: 10,000 to 100,000 emails on Basic, or 100,000 to 750,000 on Business. The Free plan has 4,000 a month, capped at 150 a day. See [Pricing Plans](https://docs.mailtrap.io/account-and-organization/billing/plans).

{% hint style="info" %}
The channel only replies. It never starts new threads, replies to all or forwards. It answers only senders you allowlist, and it checks each message's DKIM signature to reject forged senders.
{% endhint %}

### How it works

1. Someone sends an email to your Inbound address: the one Mailtrap generates for the inbox, such as `support-a1b2c3d4@inbound-mailtrap.io`, or any address on your own domain.
2. The plugin picks up the message by polling the inbox every 30 seconds, or right away through a webhook.
3. It checks the sender against your allowlist and verifies the DKIM signature. Mail that fails either check is dropped without a reply, and so are automatic replies and mailing-list mail.
4. The message and its attachments go to your agent in an OpenClaw session for that conversation.
5. The agent's answer goes back as a reply in the same email thread, with any speech audio the agent generated for it.

### Prerequisites

* OpenClaw 2026.11.1 or later. We recommend 2026.12.12 or later, from the `latest` release line, because it recovers better if the gateway crashes in the middle of an answer.
* The Mailtrap plugin for OpenClaw, version `0.1.2` or later, from [ClawHub](https://clawhub.ai/mailtrap/plugins/mailtrap).
* A Mailtrap account in the Global region. The channel doesn't work with [EU accounts](https://docs.mailtrap.io/general/eu-data-residency) (`eu.mailtrap.io`) yet.
* An Inbound inbox, either on the hosted `@inbound-mailtrap.io` domain or on your own verified domain. You'll create it in Step 2. A hosted inbox can send only 20 replies in its lifetime, and this limit doesn't reset, so for more replies, use your own domain.
* A Mailtrap API token for the channel. Step 2 shows how to scope it.
* Senders whose email domain signs mail with DKIM. Gmail and Outlook.com addresses do. A company domain may need DKIM turned on at its mail provider first.

### Step 1. Install the Mailtrap plugin from ClawHub

{% tabs %}
{% tab title="New install" %}
Install and enable the plugin, then restart the gateway:

```bash
openclaw plugins install clawhub:@mailtrap/openclaw
openclaw plugins enable mailtrap
openclaw gateway restart
```

The install asks you to confirm, for example with `Proceed with installation? [y/N]`. Newer OpenClaw versions can also ask you to accept the plugin's capabilities. In scripts, Docker and CI there's no one to answer, so add `--accept-capabilities`:

```bash
openclaw plugins install clawhub:@mailtrap/openclaw --accept-capabilities
```
{% endtab %}

{% tab title="Update" %}
Already have the plugin? The update doesn't run while the gateway is running, so stop the gateway first:

```bash
openclaw gateway stop
openclaw plugins update mailtrap
openclaw gateway start
```

In scripts and CI, use `openclaw gateway stop --force` and add `--accept-capabilities` to the update command.
{% endtab %}

{% tab title="Update in Docker" %}
To update in Docker, stop the gateway container, run the update command with `--accept-capabilities` in a one-off container that uses the same OpenClaw data, and then start the gateway container again.
{% endtab %}
{% endtabs %}

### Step 2. Create the inbox and the channel token

{% stepper %}
{% step %}
**Only for your own domain: turn on inbound receiving**

Go to **Domains**, open the domain, and on the **Domain Verification** tab enable **Inbound domain receiving**. Add the MX record it shows to your DNS, then click **Verify DNS records**.

Use a domain or subdomain that doesn't receive mail anywhere else, because the inbox catches all mail sent to it. For details, see [Creating a custom domain (catch-all) inbox](https://docs.mailtrap.io/inbound-email/receiving-emails#creating-a-custom-domain-catch-all-inbox).
{% endstep %}

{% step %}
**Create the inbox**

In Mailtrap, open **Inbound** and create an inbox: enter a name, choose the domain and click **Create**. Your first inbox gets a folder automatically.

Then note two things:

* **The inbox's address**: on the hosted domain, Mailtrap generates it for you.
* **The inbox ID**: the last number in the inbox's URL, `mailtrap.io/inbound/folders/<folder ID>/inboxes/<inbox ID>`.

<div align="left" data-with-frame="true"><figure><img src="../../.gitbook/assets/Screenshot 2026-12-22 at 20.30.35.png" alt=""><figcaption></figcaption></figure></div>
{% endstep %}

{% step %}
**Create an API token for the channel**

Go to **Settings** → **API Tokens** → **Add Token** and give the token only this access:

* **Hosted inbox**: **Admin** on the folder that holds the inbox, under **Inbound**. With less than Admin, the channel can read mail but can't reply.
* **Inbox on your own domain**: the same, plus **Admin** on that sending domain.

<div align="left" data-with-frame="true"><figure><img src="../../.gitbook/assets/C2-step2-channel-token.png" alt="" width="375"><figcaption></figcaption></figure></div>
{% endstep %}
{% endstepper %}

{% hint style="warning" %}
Keep the token private. Anyone who has it can read the mail in that folder and reply to it or forward it to any address. A token with folder access only can't use the Send API, Email Sandbox or templates, but a token with Admin on a sending domain can also send any email from that domain. New tokens expire after 365 days unless you choose another date, and the channel stops working when its token expires.
{% endhint %}

### Step 3. Configure the channel

Add the channel to `~/.openclaw/openclaw.json`. If the file already has a `channels` section, just add the `mailtrap` block to it:

```json5
{
  channels: {
    mailtrap: {
      apiToken: "your-channel-token",
      inboxId: 12345,
      allowFrom: ["you@example.com", "@yourcompany.com"],
      // from: "agent@mail.yourdomain.com",   // custom-domain inboxes only
    }
  }
}
```

* **`allowFrom`**: who may email the agent. Use exact addresses, or `@domain` for everyone on that domain. Subdomains don't match, and an empty list blocks everyone.
* **`from`**: required on a custom-domain inbox, and must be an address on that domain. Leave it out on a hosted `@inbound-mailtrap.io` inbox, where Mailtrap doesn't accept a custom sender. If `from` doesn't match the inbox type, the channel doesn't start and logs what to change.

{% hint style="warning" %}
If your agent uses a recent Claude, GPT or Gemini model, read [Code Mode](email-channel.md#code-mode) before you go on. With OpenClaw's default settings, such an agent may not be able to use any tools when it answers email.
{% endhint %}

Next, restart the gateway:

```bash
openclaw gateway restart
```

The channel starts polling the inbox every 30 seconds. Mail that was already in the inbox at the first start is skipped, so only new mail gets a reply. This happens once per account: if you change `inboxId` later, see [Switching to another inbox](email-channel.md#switching-to-another-inbox).

To check that the channel is running:

```bash
openclaw channels status --probe
```

The `Mailtrap default` line should say `running`. If it says `stopped`, see **The channel doesn't start** in [Troubleshooting](email-channel.md#troubleshooting).

### Step 4. Send a test email

From an address in `allowFrom`, send a short question to your Inbound address, for example:

```bash
What's 2+2? Reply in one line.
```

<figure><img src="../../.gitbook/assets/C3-step4-gmail-reply.png" alt=""><figcaption></figcaption></figure>

With polling, the reply arrives within a minute, plus the time the agent takes to answer.

{% hint style="info" %}
A reply from a hosted `@inbound-mailtrap.io` inbox can land in the sender's spam folder. If it doesn't show up, check there.
{% endhint %}

Then reply to that email to check that the agent remembers the conversation, and you're all set!

No reply? See **The agent didn't reply** in [Troubleshooting](email-channel.md#troubleshooting).

### Optional: receive mail by webhook instead of polling

A webhook delivers mail to the agent right away, and the channel makes fewer API calls. For this, the gateway must be reachable over HTTPS. For a quick test, a tunnel to the gateway's port (`18789` by default) works:

```bash
cloudflared tunnel --url http://localhost:18789
```

{% hint style="warning" %}
A tunnel to this port exposes the whole gateway, the Control UI included, not only the webhook. Keep gateway authentication on, and for a permanent setup prefer a reverse proxy that forwards only the `/mailtrap/webhook/` path.
{% endhint %}

You'll need two values from Mailtrap:

* **An account-level API token**: create a separate one in **Settings** → **API Tokens** and give it **Account Admin** access. The channel's token and a token limited to a Sandbox don't work here.
* **Your account ID**: find it under **Settings** → **Account Settings** → **Account Details**.

Set them only for the command itself, as shown below. Don't put this token in `~/.openclaw/.env`: the agent's Mailtrap tools read that file, so the agent would get access to your whole Mailtrap account.

To connect the webhook, run:

```bash
MAILTRAP_API_TOKEN=your-account-level-token \
MAILTRAP_ACCOUNT_ID=your-account-id \
openclaw mailtrap webhook connect --url https://<your-public-host>
```

The command creates a [webhook](https://docs.mailtrap.io/inbound-email/webhooks) for your inbox and stores its signing secret, but not the account-level token. There's no need to restart the gateway. Requests without a valid signature are rejected. With a webhook, the channel still checks the inbox when the gateway starts and every 10 minutes, so mail that arrived while it was down still gets a reply.

To go back to polling:

```bash
MAILTRAP_API_TOKEN=your-account-level-token \
MAILTRAP_ACCOUNT_ID=your-account-id \
openclaw mailtrap webhook disconnect
```

A few things to keep in mind:

* **New public URL**: if the URL changes, for example after a quick tunnel restarts, run `webhook connect` again with the new URL. It updates the existing webhook, and the 10-minute check picks up mail that arrives in between.
* **Switching to another inbox**: run `webhook disconnect` before the switch, and `webhook connect` after it, with `--account <id>` if the new inbox is under `accounts`. Otherwise the old webhook keeps pointing at the old inbox. See [Switching to another inbox](email-channel.md#switching-to-another-inbox).
* **Inboxes under `accounts`**: add `--account <id>` to both commands. It's required when the channel has only `accounts` entries and no top-level `inboxId`.
* **Existing webhook**: if the inbox already has a webhook that the plugin didn't create, `connect` stops with an error. Add `--replace` to delete that webhook and create a new one. Whatever used the old webhook stops receiving events.

### Configuration reference

All settings live under `channels.mailtrap` in `~/.openclaw/openclaw.json`.

| Setting                | Required           | Default | Description                                                                                                                                                                                                                          |
| ---------------------- | ------------------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `enabled`              | No                 | `true`  | Set to `false` to stop the channel without removing its settings. At the top level, it stops every account.                                                                                                                          |
| `apiToken`             | Yes                |         | API token the channel uses to read messages and send replies.                                                                                                                                                                        |
| `inboxId`              | Yes                |         | ID of the Inbound inbox.                                                                                                                                                                                                             |
| `allowFrom`            | No                 | `[]`    | Allowed senders: exact addresses and `@domain` entries. An empty list blocks everyone.                                                                                                                                               |
| `from`                 | Custom domain only |         | Reply sender address on your domain. Must be omitted on a hosted inbox.                                                                                                                                                              |
| `pollIntervalSec`      | No                 | `30`    | How often to poll, in seconds. From 5 to 86400 (one day). Retries and the webhook's 10-minute check run on the same timer, so a high value delays them too.                                                                          |
| `mediaMaxMb`           | No                 | `20`    | Largest incoming attachment, per file. Larger files are skipped, and the agent is told about them.                                                                                                                                   |
| `outboundMaxMb`        | No                 | `10`    | Largest attachment in a reply, per file. Larger files are left off, and the reply says so.                                                                                                                                           |
| `allowUnauthenticated` | No                 | `false` | **Testing only.** Turns off the DKIM check. The allowlist still applies.                                                                                                                                                             |
| `allowCodeMode`        | No                 | `false` | Lets OpenClaw's Code Mode run on email turns. See [Code Mode](email-channel.md#code-mode).                                                                                                                                           |
| `accounts.<id>`        | No                 |         | More inboxes. Each account needs its own `apiToken`, `inboxId`, `allowFrom` and, on a custom domain, `from`. Only `pollIntervalSec`, `mediaMaxMb` and `outboundMaxMb` are taken from the top level when an account doesn't set them. |

Here's an example with two inboxes:

```json5
{
  channels: {
    mailtrap: {
      accounts: {
        support: { apiToken: "...", inboxId: 111, allowFrom: ["@yourcompany.com"] },
        sales:   { apiToken: "...", inboxId: 222, allowFrom: ["lead@partner.com"] },
      }
    }
  }
}
```

#### Switching to another inbox

The channel remembers its place in the inbox per account, not per inbox. So if you only change `inboxId`, the agent can also answer mail that's already in the new inbox, as long as its sender passes the checks.

To skip that mail, add the new inbox under `accounts` with an ID you haven't used before (not `default`, which the top-level settings use), and remove the old inbox's settings. If you bound the channel to a specific agent in OpenClaw, add a binding for the new account ID too.

### Security

Anyone can send email to an address, so the channel limits who the agent answers and what it can do while answering.

#### Sender check

A message must pass both checks below. Otherwise, it's dropped, and the sender gets no reply or bounce.

* **Allowlist**: the sender is on your `allowFrom` list.
* **DKIM**: the message has a valid DKIM signature from the sender's domain. The plugin verifies it on the raw message, so a forged `From` address doesn't pass.

Replies always go to the `From` address that passed these checks, and a `Reply-To` header is ignored.

Keep in mind that DKIM proves that the sender's domain signed a message, not when. If someone captures a signed message and sends it to your inbox again, it still passes.

#### What the agent can use while answering email

The plugin blocks every tool that isn't on its allow list, including the tools of your other plugins and MCP servers. Shell and file tools, the browser, sub-agents, other sessions, stored secrets, scheduled jobs, OpenClaw's settings and its `message` tool are all blocked. Slash commands in an email, such as `/goal`, are never run.

<details>

<summary>See the full allow list</summary>

* **Mailtrap reads**: Inbound, Email Sandbox, templates, contacts, domains, campaigns, logs and statistics. Reads that show Email Sandbox SMTP credentials, tokens, account, permission, billing or webhook settings are blocked.
* **Sending to Email Sandbox**: allowed. Every other Mailtrap tool that sends or changes something is blocked.
* **Web search and X search**: search results only. Opening a web page isn't allowed.
* **Images, PDFs and text to speech**: the agent can open only email attachments and media that OpenClaw's tools generated. This isn't limited to the current conversation: if the agent knows the file name, it can also open other senders' attachments and media from other conversations. These files are stored under names that include a random ID.
* **Reading skills**: skills that run a script or need other files don't work on email turns.
* **Memory and the wiki**: searching and reading.
* **OpenClaw's own helpers**: tool search, ending a turn, structured output, reading the conversation's goal and updating its progress card. A tool called through tool search is checked like a direct call.
* **Code mode tools**: `exec` without a shell command, which Codex's code mode uses, and, when `allowCodeMode` is on, OpenClaw's Code Mode tools `exec` and `wait`. See [Code Mode](email-channel.md#code-mode).

</details>

#### What these rules don't cover

* **They don't isolate the agent.** They check each tool call. If people you don't fully trust can email the agent, also run it with OpenClaw's exec approvals or in a sandbox.
* **Allowed senders can learn what the agent knows.** The agent can quote your notes (`MEMORY.md`, `USER.md`, memory and the wiki), and it can look up inbound messages, contacts and email logs in Mailtrap. Only allowlist people you'd share these with. If the agent doesn't need the Mailtrap tools, keep `MAILTRAP_API_TOKEN` out of `~/.openclaw/.env`.
* **Tools are recognized by name only.** If another plugin or MCP server has a tool with the same name as an allowed one, that tool is allowed too. Upper and lower case don't matter, and neither do OpenClaw's aliases, such as `Bash` for `exec`. Don't install plugins or MCP servers with such tool names, or with tools that start with `mailtrap__`, next to this channel.

### Code Mode

With Code Mode, the agent calls its tools from code that it writes. OpenClaw turns it on by itself for models that prefer it, which includes many recent Claude, GPT and Gemini models. Email turns refuse Code Mode by default, so with such a model, the agent can only answer email in plain text, without any tools.

You have two options:

*   **Turn Code Mode off for the agent that answers email (recommended).** In `openclaw.json`, replace `main` with the agent's ID if it's different:

    ```json5
    {
      agents: {
        entries: {
          main: { tools: { codeMode: false } }
        }
      }
    }
    ```
* **Set `allowCodeMode: true` on the channel.** Every tool that the code calls is still limited by the allow list, but an email can then influence code that OpenClaw runs. OpenClaw's default `node` executor isn't a security boundary, so also set `codeMode: { executor: "quickjs" }` for that agent, in the same place as above. The gateway logs a warning at start while `allowCodeMode` is on.

**Note**: These settings are about OpenClaw's own Code Mode. An agent that runs on Codex has a separate code mode, which stays on for email turns. The tools it calls are checked against the same allow list.

### Use cases

* **Team inbox**: let your teammates email questions to the agent from your company domain (`@yourcompany.com` in `allowFrom`) and get answers in the same thread. For more than 20 replies, use an inbox on your own domain.
* **Your agent on the go**: reach the agent from any email client, including your phone, as long as you write from an address in `allowFrom`.
* **Document review by email**: send the agent an image or a PDF and get its notes back as a reply.
* **Voice replies**: ask the agent to answer with text to speech, and it attaches the audio to its reply.

### Technical notes

* **The reply**: the sender gets the agent's final answer as one plain-text email in the same thread. Markdown formatting isn't rendered.
* **One session per conversation**: each email thread runs in its own OpenClaw session, separate from your main session. If two allowed senders write in the same thread, each gets a separate session. A reply that comes more than about 30 days after the last message in the thread can start a new session.
* **Restarts**: the plugin records every incoming message before it handles it. If the gateway stops, restarts or crashes in the middle of an answer, the plugin runs the message again after the restart, and the reply can take a few minutes longer. After a crash on OpenClaw 2026.11.1, the sender can get a short notice from OpenClaw instead of the answer. In rare cases, on any version, there's no reply at all. In both cases, they need to send the email again.
* **Duplicates**: a reply that was already sent isn't sent again after a restart. The exception is when the plugin can't find that reply in the Mailtrap thread, for example because the thread can't be read. Then it sends the reply again.
* **Incoming attachments**: saved to OpenClaw's media store and given to the agent, up to `mediaMaxMb` per file.
* **Outgoing attachments**: for now, the only file the agent can attach is audio from text to speech, up to `outboundMaxMb`. It can't create other files on email turns or send back a file that the sender attached. If it tries to attach another file, the file is left off and the reply names it. Image, video and music generation isn't available on email turns yet.
* **One email at a time**: the channel answers one email at a time per account, so a long answer delays the next ones.
* **Size limits**: a reply with more than about 960 KB of text isn't sent. A message larger than 40 MB, attachments included, is dropped, and the log gives the reason `dkim-raw-unavailable`.

### Troubleshooting

<details>

<summary><strong>The agent didn't reply</strong></summary>

Run `openclaw logs` and look for lines that contain `mailtrap:`. Add `--limit 1000` to see older lines.

**`mailtrap: message dropped`** means the message was ignored on purpose. The line includes a reason:

* **`not-allowlisted`**: add the address or its `@domain` to `allowFrom`. The address must match exactly, dots included. The change applies without a restart.
* **`dkim-missing` or `dkim-fail`**: the sender's domain didn't sign the message, or the message was changed on the way. Try from a provider that signs with DKIM, such as Gmail.
* **`dkim-misaligned`**: the message is signed, but by another domain, for example the mail provider's. Turn on DKIM for the sender's own domain at that provider.
* **`dkim-partial-body`**: the signature covers only part of the message, so the rest can't be trusted.
* **`dkim-raw-unavailable`**: the message is larger than 40 MB, or the plugin couldn't download its raw copy from Mailtrap to check the signature.
* **`dkim-error`, `dkim-bad-from`, `dkim-from-mismatch` or `no-sender-address`**: the message couldn't be read or checked. It has no usable sender address, no `From` header or more than one, or a `From` header that doesn't match the sender Mailtrap reports.
* **`auto-submitted`**: the message is an automatic reply, such as an out-of-office note, or bulk or mailing-list mail. The channel never answers these, so that two automatic systems don't keep replying to each other.

Dropped messages aren't processed again, so send a new email after you fix the cause.

**Other log lines:**

* **`mailtrap: sender check could not run`**: the plugin couldn't download the message or look up the DKIM key in DNS. It tries 5 times over about 15 minutes and then drops the message. Check that the gateway's machine or container can look up DNS TXT records.
* **`mailtrap: Mailtrap refused the request`**: usually the token is wrong, expired or doesn't have **Admin** access (see [Step 2](email-channel.md#step-2-create-the-inbox-and-the-channel-token)). On a hosted inbox, it can also mean that the inbox has used up its 20 replies (see [Prerequisites](email-channel.md#prerequisites)). The line includes Mailtrap's own error text, which then says "Sending usage of this inbox has reached its limit." The message is kept and retried for up to a week, at least every 30 minutes. For the reply limit, retries don't help, because the limit doesn't reset.
* **`mailtrap: poll failed`**: the channel can't read the inbox. Check the token and the network. It tries again at the next poll.
* **`mailtrap: could not fetch message` or `mailtrap: reply failed`**: Mailtrap returned an error or couldn't be reached. Temporary errors are retried up to 8 times.
* **`mailtrap: agent turn failed`**: the model or the agent returned an error, or the gateway was stopped in the middle of the answer. The plugin tries 3 times and then gives up. Check that the agent answers in another channel. The sender can also get OpenClaw's error text as the reply.
* **`mailtrap: session busy, turn not run; retrying later`**: the agent is still busy in the same conversation, for example after a restart. The plugin retries for about 45 minutes and then gives up.
* **`mailtrap: queued agent turn ended without a known outcome`**: the answer was interrupted and won't be tried again. Send the email again.
* **`mailtrap: reply is too large to store; not sent`**: see the size limits in [Technical notes](email-channel.md#technical-notes), and ask for a shorter answer.

**No line about the message:**

* The email was in the inbox before the first start. Older mail is skipped, and the first start logs `mailtrap: first start, cursor set; existing mail is ignored`. Send a new email.
* The email came from the inbox's own address or from the channel's `from` address. These are ignored, even if they match `allowFrom`.
* The agent finished without an answer.
* The channel isn't running, or `inboxId` isn't the inbox you wrote to. Check with `openclaw channels status --probe`, and check that the plugin is loaded with `openclaw plugins inspect mailtrap --runtime`.

</details>

<details>

<summary><strong>The channel doesn't start</strong></summary>

If `openclaw channels status --probe` shows the account as `stopped`, and the line also says `not configured`, then `apiToken` or `inboxId` is missing. Set both values for the account. The log doesn't mention this.

If the line doesn't say `not configured`, run `openclaw logs` and look for a line with `channel exited:`, which gives the reason:

* **`Mailtrap rejects a custom "from" there`**: hosted `@inbound-mailtrap.io` inboxes don't accept a custom sender address. Remove `from`.
* **`set "from" to an address on ...` or `must be an address on ...`**: on a custom-domain inbox, set `from` to an address on the inbox's domain.
* **`was not found with this token`**: check `inboxId`, and that the token has access to the folder that holds the inbox.
* **Any other error from Mailtrap**: check that `apiToken` is correct and not expired, and that the account isn't an EU account.

The gateway tries to start the channel again up to 10 times. If it's still stopped after you fix the cause, run `openclaw gateway restart`.

</details>

<details>

<summary><strong>Install fails</strong></summary>

If the install fails with "requires capability consent", it ran without a terminal to answer the prompt. Add `--accept-capabilities` to `openclaw plugins install`.

</details>

<details>

<summary><strong>Provenance</strong> <strong>warning</strong></summary>

ClawHub currently shows a "provenance-invalid" trust warning for the plugin. The plugin still loads and works.

</details>

<details>

<summary><strong>A command was blocked</strong></summary>

If the agent tried to run a command and said it was blocked, that's expected: only the tools on the allow list work on email turns (see [Security](email-channel.md#security)). If the agent can't use any tool at all, see [Code Mode](email-channel.md#code-mode).

</details>

### FAQ

<details>

<summary><strong>Can the agent email people who didn't write to it?</strong></summary>

Not while it's answering email: the only email that goes out is the reply to the sender. In other channels, the agent can send email with the Mailtrap MCP tools if you gave them a token that can send.

</details>

<details>

<summary><strong>Does the email channel replace the Mailtrap MCP tools?</strong></summary>

No, the plugin includes both. The MCP tools let the agent send email and manage Mailtrap when you ask it in another channel. The email channel lets people reach the agent by email.

</details>

<details>

<summary><strong>Polling or webhook: which should I use?</strong></summary>

Polling needs no public URL, and the agent starts on a new email within about 30 seconds. Use a webhook when the gateway has a public HTTPS address and you want replies to start right away.

</details>

<details>

<summary><strong>Can I connect more than one inbox?</strong></summary>

Yes. Add one entry per inbox under `channels.mailtrap.accounts`, each with its own token, inbox ID and allowlist.

</details>

### What's next

* [Mailtrap plugin for OpenClaw: install, skills and Email Sandbox](email-sandbox.md)
* [Mailtrap plugin on ClawHub](https://clawhub.ai/mailtrap/plugins/mailtrap) and its [source on GitHub](https://github.com/mailtrap/mailtrap-openclaw)
* [Mailtrap Inbound docs](https://docs.mailtrap.io/inbound-email/overview)
* [Mailtrap Inbound webhooks](https://docs.mailtrap.io/inbound-email/webhooks)
