---
description: >-
  Send Neon Managed Better Auth emails through Mailtrap, and catch the emails
  your Neon preview branches send in Email Sandbox.
cover: ../../.gitbook/assets/neon-cover.png
coverY: 0
---

# Neon

[Neon](https://neon.com) is a serverless backend platform for apps and agents. It's built on Lakebase Postgres and includes authentication, functions, object storage, and an AI gateway, and every service branches with your data for development, testing, and previews.

Neon's authentication service, [Managed Better Auth](https://neon.com/docs/auth/overview), is built on [Better Auth](https://www.better-auth.com) and keeps your users in your Neon database. It sends sign-in codes and magic links, and codes or links that verify an email address or reset a password. By default, these emails come from a shared Neon address with Neon branding.

With Mailtrap, you can:

* Send Managed Better Auth emails from your own domain with Email Live Sending
* Catch the emails your Neon preview branches send in Email Sandbox, so test sign-ups never reach real inboxes

### Send Managed Better Auth emails with Mailtrap

Managed Better Auth can send its emails through Mailtrap in two ways:

* **Custom SMTP**: you enter your Mailtrap SMTP credentials in Neon, and Managed Better Auth sends its default emails from your sending domain.
* **Webhooks**: Managed Better Auth calls a webhook handler for each email, and the handler sends it with your own Mailtrap Email Templates.

{% content-ref url="managed-better-auth.md" %}
[managed-better-auth.md](managed-better-auth.md)
{% endcontent-ref %}

### Test Managed Better Auth emails on Neon branches with Email Sandbox

Every Neon branch has its own Managed Better Auth settings, including its email provider. Your production branch sends through Email Live Sending, and your preview branches send through Email Sandbox, so the emails your preview environments and end-to-end tests trigger are caught in a sandbox.

{% content-ref url="email-sandbox.md" %}
[email-sandbox.md](email-sandbox.md)
{% endcontent-ref %}
