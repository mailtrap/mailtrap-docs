---
description: >-
  Connect OpenClaw to Mailtrap to test your agent's emails in Email Sandbox, and
  give the agent its own email address with the email channel.
cover: ../../.gitbook/assets/openclaw-cover.png
coverY: 0
---

# OpenClaw

[OpenClaw](https://openclaw.ai/) is an open-source AI assistant that you run yourself and message from the apps you already use. The [Mailtrap plugin for OpenClaw](https://clawhub.ai/mailtrap/plugins/mailtrap) connects it to Mailtrap, so your agent can work with email.

With the plugin, you can:

* Catch the emails your agent sends while you test it in Email Sandbox, so they never reach real recipients.
* Give your agent its own email address with Mailtrap Inbound, so people can email it and get a reply.

### Integration options

The Mailtrap plugin supports two main setups. You install it once from ClawHub, and you can use either setup or both.

### Test your agent's emails with Email Sandbox

Connect your agent to Mailtrap's tools and let it send test emails to your Sandbox instead of real inboxes. This setup is ideal for checking what your agent writes and sends before you trust it with real email.

**Key features:**

* Send test emails and read them back with simple prompts.
* Keep the agent in the Sandbox with an API token limited to it.
* Inspect every message in Mailtrap or through the agent.
* Move on to live sending, templates and contacts when you're ready.

See the Email Sandbox guide for detailed setup instructions.

{% content-ref url="email-sandbox.md" %}
[email-sandbox.md](email-sandbox.md)
{% endcontent-ref %}

### Let people email your agent with the email channel

In OpenClaw, a channel is a way to message your agent. The email channel adds email: people write to your Mailtrap Inbound address, and the agent replies in the same thread. This setup is ideal for a team inbox, or for reaching your agent from any email client.

**Key features:**

* Use a hosted Mailtrap address or your own domain
* Answer only the senders you allow, with a DKIM check that rejects forged ones
* Keep each email thread as its own conversation, attachments included
* Receive mail by polling, with no public URL, or right away through a webhook

See the email channel guide for detailed setup instructions.

{% content-ref url="email-channel.md" %}
[email-channel.md](email-channel.md)
{% endcontent-ref %}

### Which setup should you choose?

**Choose Email Sandbox if you:**

* Are new to the plugin and want a safe place to start
* Want to see what your agent sends before it emails real people
* Are building automations that send email
* Want to manage Mailtrap from a chat with your agent

**Choose the email channel if you:**

* Want people to reach your agent by email
* Need the agent to reply in the same email thread
* Want to control exactly who the agent answers

**Use both if you** want an agent that answers email and also sends test emails when you ask it to. Each setup has its own API token, so you can limit what each one can access.

### Getting started

For either setup, you'll need OpenClaw 2026.11.1 or later and a Mailtrap account in the Global region. The plugin doesn't work with [EU accounts](https://docs.mailtrap.io/general/eu-data-residency) yet.

Both guides above contain step-by-step instructions, screenshots, and troubleshooting tips. Choose the setup that best fits your use case and follow the corresponding guide.
