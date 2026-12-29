---
title: Mailtrap Documentation
description: >-
  Complete email infrastructure for developers. Send production emails, test in
  sandbox, and run email campaigns - all in one platform.
icon: house
---

# Documentation

Build, test, and send emails with confidence using Mailtrap's comprehensive email platform designed for developers and product teams.

## Official SDKs

Get started quickly with our official SDKs for your favorite programming language.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><i class="fa-node-js">:node-js:</i> <strong>Node.js</strong></td><td><em>Official Node.js SDK for Mailtrap</em></td><td><a href="https://app.gitbook.com/s/gkNigAKiqQtQub1GOdjY/sdk/nodejs-integration">Node.js</a></td><td></td></tr><tr><td><i class="fa-php">:php:</i> <strong>PHP</strong></td><td><em>Official PHP SDK for Mailtrap</em></td><td><a href="https://app.gitbook.com/s/gkNigAKiqQtQub1GOdjY/sdk/php-integration">PHP</a></td><td></td></tr><tr><td><i class="fa-gem">:gem:</i> <strong>Ruby</strong></td><td><em>Official Ruby SDK for Mailtrap</em></td><td><a href="https://app.gitbook.com/s/gkNigAKiqQtQub1GOdjY/sdk/ruby-integration">Ruby</a></td><td></td></tr><tr><td><i class="fa-microsoft">:microsoft:</i> <strong>.NET</strong></td><td><em>Official .NET SDK for Mailtrap</em></td><td><a href="https://app.gitbook.com/s/gkNigAKiqQtQub1GOdjY/sdk/dotnet-integration">.NET</a></td><td></td></tr><tr><td><i class="fa-java">:java:</i> <strong>Java</strong></td><td><em>Official Java SDK for Mailtrap</em></td><td><a href="https://app.gitbook.com/s/gkNigAKiqQtQub1GOdjY/sdk/java-integration">Java</a></td><td></td></tr><tr><td><i class="fa-python">:python:</i> <strong>Python</strong></td><td><em>Official Python SDK for Mailtrap</em></td><td><a href="https://app.gitbook.com/s/gkNigAKiqQtQub1GOdjY/sdk/python-integration">Python</a></td><td></td></tr><tr><td><i class="fa-laravel">:laravel:</i> <strong>Laravel</strong></td><td><em>Laravel integration with Mailtrap PHP SDK</em></td><td><a href="https://app.gitbook.com/s/gkNigAKiqQtQub1GOdjY/sdk/php-integration">PHP</a></td><td></td></tr><tr><td><i class="fa-symfony">:symfony:</i> <strong>Symfony</strong></td><td><em>Symfony integration with Mailtrap PHP SDK</em></td><td><a href="https://app.gitbook.com/s/gkNigAKiqQtQub1GOdjY/sdk/php-integration">PHP</a></td><td></td></tr><tr><td><i class="fa-golang">:golang:</i> <strong>Go</strong></td><td><em>Official Go SDK for Mailtrap</em></td><td><a href="https://app.gitbook.com/s/gkNigAKiqQtQub1GOdjY/sdk/go-integration">Go</a></td><td></td></tr><tr><td><i class="fa-phoenix-framework">:phoenix-framework:</i> <strong>Elixir</strong></td><td><em>Official Elixir SDK for Mailtrap</em></td><td><a href="https://app.gitbook.com/s/gkNigAKiqQtQub1GOdjY/sdk/elixir-integration">Elixir</a></td><td></td></tr></tbody></table>

{% columns %}
{% column %}
**Get started in 5 Minutes**

Setting up Mailtrap should be the easiest part of your email journey. With clear endpoints, copy-paste-ready examples, and instant authentication, you'll send your first email in minutes — not hours.

No guesswork, no complexity — just your first successful email, fast.

[Get started](getting-started/email-live-sending.md) [API reference](https://docs.mailtrap.io/developers)
{% endcolumn %}

{% column %}
{% code title="index.js" overflow="wrap" %}
```javascript
// Send your first email
const { MailtrapClient } = require("mailtrap");

const client = new MailtrapClient({
  token: "YOUR_API_TOKEN"
});

await client.send({
  from: { email: "hello@example.com" },
  to: [{ email: "user@example.com" }],
  subject: "Hello from Mailtrap!",
  text: "Welcome to Mailtrap Email API"
});
```
{% endcode %}
{% endcolumn %}
{% endcolumns %}

## Official clients

Use one of the official clients to set up Mailtrap and get started quickly.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-type="content-ref"></th><th data-hidden data-card-target data-type="content-ref"></th></tr></thead><tbody><tr><td><i class="fa-mcp">:mcp:</i> <strong>MCP</strong></td><td><em>Official Mailtrap MCP server</em></td><td><a href="for-ai-agents/tools/mcp-server.md">mcp-server.md</a></td><td><a href="for-ai-agents/tools/mcp-server.md">mcp-server.md</a></td></tr><tr><td><i class="fa-rectangle-terminal">:rectangle-terminal:</i> <strong>CLI</strong></td><td><em>Official command-line interface for Mailtrap</em></td><td><a href="for-ai-agents/tools/mailtrap-cli-app.md">mailtrap-cli-app.md</a></td><td><a href="for-ai-agents/tools/mailtrap-cli-app.md">mailtrap-cli-app.md</a></td></tr></tbody></table>

## Quick start guides

Choose your product and get up and running quickly with our step-by-step guides.

<table data-view="cards"><thead><tr><th></th><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><i class="fa-paper-plane">:paper-plane:</i> <strong>Email Live Sending</strong></td><td>Send Production Emails</td><td><em>Deliver transactional emails reliably with our API or SMTP service. Get detailed analytics and ensure high deliverability.</em></td><td><a href="getting-started/email-live-sending.md">email-live-sending.md</a></td><td></td></tr><tr><td><i class="fa-bug">:bug:</i> <strong>Email Sandbox</strong></td><td>Test Before Sending</td><td><em>Catch and inspect emails in a safe testing environment. Preview, analyze, and debug emails before they reach real inboxes.</em></td><td><a href="getting-started/email-sandbox.md">email-sandbox.md</a></td><td></td></tr><tr><td><i class="fa-cart-arrow-up">:cart-arrow-up:</i> <strong>Email Marketing</strong></td><td>Run Email Campaigns</td><td><em>Design, send, and track marketing campaigns. Manage subscribers and analyze campaign performance.</em></td><td><a href="getting-started/email-marketing.md">email-marketing.md</a></td><td></td></tr></tbody></table>

## Having trouble?

* **Can’t add a sending domain?** Check [domain setup and permissions](https://docs.mailtrap.io/general/sending-domain).
* **Recipient rejected or suppressed?** See [Suppressions](https://docs.mailtrap.io/general/suppressions-list).
* **Webhook missing or returning 403?** See [Webhooks](https://docs.mailtrap.io/general/webhooks).
* **Need to replace an API token?** See [API Tokens](https://docs.mailtrap.io/general/api-tokens).
* **Testing verification emails or magic links?** See [Sandbox API integration](https://docs.mailtrap.io/email-sandbox/setup/sandbox-api-integration).

## Explore features

Discover the full range of features and capabilities across our email platform.

{% columns %}
{% column width="33%" %}
<i class="fa-paper-plane">:paper-plane:</i> **Email Live Sending**

* [API Integration](email-live-sending/setup/api-integration.md)
* [SMTP Integration](email-live-sending/setup/smtp-integration.md)
* [Email Templates](email-templates/)
* [Email Logs](email-live-sending/analytics/logs.md)
* [Webhooks](webhooks/)
{% endcolumn %}

{% column width="33%" %}
<i class="fa--bug">:-bug:</i> **Email Sandbox**

* [Email Template Inspector](email-sandbox/testing/email-template.md)
* [HTML Check](email-sandbox/testing/email-html.md)
* [Deliverability Tests](email-sandbox/testing/spam-blacklist-reports.md)
* [Sandbox API](email-sandbox/sandbox-api-integration.md)
* [Team Collaboration](email-sandbox/sharing-sandboxes.md)
{% endcolumn %}

{% column width="33%" %}
<i class="fa-cart-arrow-up">:cart-arrow-up:</i> **Email Marketing**

* [Campaign Management](/broken/pages/KQJeQwYsPTM10vTdzzLK)
* [Contacts Management](email-marketing/contacts/)
* [Email Templates](/broken/pages/XCrIa1Ik7LXPWOZHbdAV)
* [Statistics](email-marketing/analytics-and-reports/statistics.md)
* [Segments](email-marketing/contacts/segments.md)
{% endcolumn %}
{% endcolumns %}

{% hint style="info" %}
For a detailed overview of Mailtrap's security and privacy practices, consult the official [Trust Center](https://trust.railsware.com/?product=mailtrap).
{% endhint %}

## Guides & integrations

Learn how to integrate Mailtrap with your favorite tools and migrate from other services.

<table data-view="cards"><thead><tr><th></th><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th></tr></thead><tbody><tr><td><i class="fa-link">:link:</i> <strong>Integrations</strong></td><td>Third-party Tools</td><td><em>Connect Mailtrap with Laravel, Rails, Node.js, Python and more popular frameworks.</em></td><td><a href="https://app.gitbook.com/s/gkNigAKiqQtQub1GOdjY/guides">Guides</a></td></tr><tr><td><i class="fa-globe">:globe:</i> <strong>DNS Setup</strong></td><td>Domain Configuration</td><td><em>Configure SPF, DKIM, and DMARC records with guides for all major DNS providers.</em></td><td><a href="sending-domain/">sending-domain</a></td></tr></tbody></table>

## Migrations

Migrating from another solution? Select your provider below and migrate easily:

<table data-view="cards"><thead><tr><th></th><th data-hidden data-card-target data-type="content-ref"></th></tr></thead><tbody><tr><td>SendGrid</td><td><a href="https://mailtrap.io/sendgrid-migration/">https://mailtrap.io/sendgrid-migration/</a></td></tr><tr><td>Mailgun</td><td><a href="https://mailtrap.io/mailgun-migration/">https://mailtrap.io/mailgun-migration/</a></td></tr><tr><td>Intuit Mailchimp</td><td><a href="https://mailtrap.io/mandrill-migration/">https://mailtrap.io/mandrill-migration/</a></td></tr><tr><td>Amazon SES</td><td><a href="https://mailtrap.io/amazon-ses-migration/">https://mailtrap.io/amazon-ses-migration/</a></td></tr><tr><td>Postmark</td><td><a href="https://mailtrap.io/postmark-migration/">https://mailtrap.io/postmark-migration/</a></td></tr><tr><td>Brevo</td><td><a href="https://mailtrap.io/brevo-migration/">https://mailtrap.io/brevo-migration/</a></td></tr></tbody></table>

## Ready to get started?

{% hint style="info" %}
**New to Mailtrap?** Start with our [Email Sandbox](getting-started/email-sandbox.md) to test your emails in a safe environment, then move to [Email Live Sending](getting-started/email-live-sending.md) for production sending.
{% endhint %}

<table data-card-size="large" data-view="cards"><thead><tr><th></th><th></th><th></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><i class="fa-rocket-launch">:rocket-launch:</i> <strong>Start with a Free plan</strong></td><td><em>Get started with Mailtrap's free plan. No credit card required. Test emails, send up to 4000 emails/m, and explore all features.</em></td><td><a href="https://mailtrap.io/register/signup?utm_source=gitbook&#x26;utm_campaign=article" class="button secondary">Sing up free</a></td><td></td></tr><tr><td><i class="fa-message">:message:</i> <strong>Talk to Sales</strong></td><td><em>Need a custom plan or have enterprise requirements? Our team is ready to help you find the perfect solution.</em></td><td><a href="https://mailtrap.io/talk-to-sales/?utm_source=gitbook&#x26;utm_campaign=article" class="button secondary">Contact Sales</a></td><td></td></tr></tbody></table>
