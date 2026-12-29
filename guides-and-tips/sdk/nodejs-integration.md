---
description: >-
  Learn how to integrate Mailtrap with Node.js applications using SDK, SMTP, or
  RESTful API for email sending.
cover: ../.gitbook/assets/nodejs-cover.png
coverY: 0
---

# Node.js

<a href="https://github.com/mailtrap/mailtrap-nodejs" class="button primary">Mailtrap Node.js SDK on GitHub</a>

### Overview

Mailtrap can be integrated with Node.js apps for email sending purposes with SDK, SMTP, and RESTful API.

### Email Live Sending for Node.js

#### SDK integration

The [Mailtrap Node.js SDK](https://github.com/mailtrap/mailtrap-nodejs) provides a simple and intuitive way to send transactional and bulk emails from your Node.js applications. The SDK supports:

* Transactional email sending
* [Nodemailer](https://github.com/mailtrap/mailtrap-nodejs?tab=readme-ov-file#nodemailer-transport)
* Batch email sending
* Template management
* [Contacts and segment management](https://github.com/mailtrap/mailtrap-nodejs/blob/main/examples/contact-segments/everything.ts)
* Sandbox testing
* Account management

### Installation

Install the SDK using npm or yarn:

{% code title="npm" %}
```bash
npm install mailtrap
```
{% endcode %}

{% code title="yarn" %}
```bash
yarn add mailtrap
```
{% endcode %}

### Minimal Example

Here's a minimal example to send your first email:

{% code title="index.js" %}
```javascript
import { MailtrapClient } from "mailtrap";

const mailtrap = new MailtrapClient({
  token: process.env.MAILTRAP_API_KEY, // You can create your API key here https://mailtrap.io/settings/api-tokens
});

mailtrap
  .send({
    from: { name: "Mailtrap Test", email: "sender@example.com" },
    to: [{ email: "recipient@example.com" }],
    subject: "Hello from Mailtrap Node.js",
    text: "Plain text body",
  })
  .then(console.log)
  .catch(console.error);
```
{% endcode %}

{% hint style="info" %}
Get your API token from your Mailtrap account under **Settings → API Tokens**.
{% endhint %}

#### SMTP integration

To integrate SMTP with your Node.js app, navigate to the **Integration** tab under Sending Domains and copy/paste the ready-made code snippet or credentials.

{% hint style="info" %}
You'll have to use Nodemailer, as Node.js doesn't have built-in support for SMTP sending. For the full setup, including the Mailtrap transport for Nodemailer, see the [Nodemailer guide](../guides/nodemailer.md).
{% endhint %}

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/Screenshot 2026-12-02 at 11.47.26.png" alt=""><figcaption></figcaption></figure></div>

Read more about SMTP integration in the [Email Live Sending - SMTP Integration](https://app.gitbook.com/s/S3xyr7ba7aGO19rc8dSK/email-live-sending/setup/smtp-integration) article.

#### RESTful API integration

To integrate Mailtrap using RESTful API, use the sample configuration among **Code samples** under the API section.

API integration can be used with any Node.js framework or library that supports HTTP requests. For more details, refer to the [API documentation](https://api-docs.mailtrap.io/docs/mailtrap-api-docs/5tjdeg9545058-mailtrap-api).

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/Screenshot 2026-12-02 at 12.42.01.png" alt=""><figcaption></figcaption></figure></div>

Read more about API integration in the [Email Live Sending - API Integration](https://app.gitbook.com/s/S3xyr7ba7aGO19rc8dSK/email-live-sending/setup/api-integration) article.

### Inbound Email for Node.js

To integrate Inbound Email for Node.js, open your inbox and use the configuration available among **Code samples**.

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/Screenshot 2026-12-02 at 13.16.41.png" alt=""><figcaption></figcaption></figure></div>
