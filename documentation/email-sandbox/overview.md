---
title: Email Sandbox Overview
description: >-
  Test and preview emails safely in a sandbox environment before sending to
  production
---

# Overview

Email Sandbox is a safe testing environment that captures all your test emails, preventing them from reaching real inboxes. Perfect for development, QA testing, and staging environments, it ensures your email functionality works flawlessly before going live.

{% hint style="info" %}
Mailtrap has two regions: Global and EU. If your account is in the EU, use the hosts listed in EU Data Residency.
{% endhint %}

<details>

<summary>For use with AI assistants</summary>

AI-readable resources:

This page as Markdown — [https://docs.mailtrap.io/email-sandbox/overview.md](https://docs.mailtrap.io/email-sandbox/overview.md)

API reference as Markdown — [https://docs.mailtrap.io/developers/email-sandbox/messages.md](https://docs.mailtrap.io/developers/email-sandbox/messages.md)

llms.txt — [https://docs.mailtrap.io/llms.txt](https://docs.mailtrap.io/llms.txt)

llms-full.txt — [https://docs.mailtrap.io/llms-full.txt](https://docs.mailtrap.io/llms-full.txt)

For setup with AI assistant, here is context about Mailtrap Email Sandbox:

Email Sandbox is for testing and debugging only — it is a fake SMTP server that traps all emails sent from your application. Emails sent to Sandbox never reach real recipients. No domain setup or verification is required to start using Sandbox.

For live email sending to real recipients, refer to the Email Live Sending setup guide ([https://docs.mailtrap.io/getting-started/email-api-smtp.md](https://docs.mailtrap.io/getting-started/email-api-smtp.md)).

SMTP credentials for Sandbox can be found in the Mailtrap UI or programatically. Go to Sandboxes ([https://mailtrap.io/sandboxes](https://mailtrap.io/sandboxes)), select your sandbox, then open the Integration tab. Each sandbox has its own unique SMTP username and password. The global host is `sandbox.smtp.mailtrap.io` and the EU host is `sandbox.smtp.eu.mailtrap.io` , port 25, 465, 587 or 2525. API endpoint that returns SMTP credentials: [https://docs.mailtrap.io/developers/email-sandbox/sandboxes-inboxes.md](https://docs.mailtrap.io/developers/email-sandbox/sandboxes-inboxes.md)

When you're ready to move from Sandbox to live sending, the switch depends on your integration method:

— If using SMTP directly: replace the Sandbox SMTP credentials with live sending SMTP credentials, found in Sending Domains ([https://mailtrap.io/domains](https://mailtrap.io/domains)) → select your domain → Integration tab → SMTP.

— If using a Mailtrap SDK: all official SDKs use the same pattern — a sandbox boolean flag and a Sandbox ID in the client constructor. To switch to live sending, set sandbox to false and drop the Sandbox ID.

— If using the API directly:&#x20;

**For Global**: change the endpoint from the Sandbox API (`https://sandbox.api.mailtrap.io/api/send/{inbox_id}`) to the Transactional (`https://send.api.mailtrap.io/api/send`) or Bulk (`https://bulk.api.mailtrap.io/api/send`) sending endpoint.

**For EU**: change the endpoint from the Sandbox API (`https://sandbox.api.eu.mailtrap.io/api/send/{inbox_id}`) to the Transactional (`https://send.api.eu.mailtrap.io/api/send`) or Bulk (`https://bulk.api.eu.mailtrap.io/api/send`) sending endpoint.



</details>

## What is Email Sandbox?

Email Sandbox acts as a **fake SMTP** server that traps all emails sent from your application. Instead of delivering to actual recipients, emails are captured in a secure inbox where you can:

* Preview how emails look across different clients
* Test email workflows without risk
* Validate HTML rendering and responsiveness
* Debug email issues before production
* Share test results with your team

{% hint style="info" %}
You don't need to verify your domain to start testing emails with Sandbox.
{% endhint %}

## Key Features

### Safe Testing Environment

* **Zero Risk**: Emails never reach real recipients
* **Multiple Sandboxes**: Separate environments for different projects
* **Email Address per Sandbox**: Unique inbound email addresses for each sandbox
* **Team Collaboration**: Share sandboxes with team members

### Email Analysis Tools

* **HTML/Text Preview**: See exactly how emails render
* **Spam Score Analysis**: Predict spam filter behavior
* **Email Headers**: Inspect all technical details
* **Attachment Support**: Test file attachments

### Advanced Testing

* **Bounce Emulation**: Test bounce handling
* **API & SDKs**: Full programmatic access with official SDKs

### Collaboration Features

* **Shared Sandboxes**: Team-wide access
* **Email Forwarding**: Share specific test cases
* **Access Control**: Manage permissions

## Use Cases

### Development Testing

Perfect for developers building email features:

* Test email templates during development
* Verify dynamic content and personalization
* Debug email sending logic
* Test different email scenarios
* Validate email formatting

### QA & Staging

Essential for quality assurance:

* End-to-end workflow testing
* Cross-client compatibility checks
* Regression testing
* Performance testing
* User acceptance testing

### Email Design

Ideal for designers and marketers:

* Preview email designs
* Test responsive layouts
* Check image rendering
* Validate link tracking
* Review content formatting

## How It Works

### 1. Simple Integration

Choose your integration method:

**SMTP Configuration:**

{% tabs %}
{% tab title="Global" %}
<pre><code><strong>Host: sandbox.smtp.mailtrap.io
</strong>Port: 2525
Username: YOUR_SANDBOX_USERNAME
Password: YOUR_SANDBOX_PASSWORD
</code></pre>
{% endtab %}

{% tab title="EU" %}
{% code expandable="true" %}
```
Host: sandbox.smtp.eu.mailtrap.io
Port: 2525
Username: YOUR_SANDBOX_USERNAME
Password: YOUR_SANDBOX_PASSWORD
```
{% endcode %}
{% endtab %}
{% endtabs %}

**Unique Email Addresses:** Each sandbox provides unique @mailtrap.io addresses for inbound testing.

### 2. Send & Receive Test Emails

* **Outbound**: Your application sends emails normally - Sandbox captures them
* **Inbound**: Send emails to your sandbox's unique addresses for testing replies and parsing

### 3. Review & Analyze

Access your sandbox to preview, test, and share all captured emails (both sent and received).

## Quick Start

{% stepper %}
{% step %}
**Create a Sandbox**

Log in and create your first sandbox. Name it based on your project or environment.
{% endstep %}

{% step %}
**Configure Your App**

Update your application's SMTP settings with sandbox credentials.
{% endstep %}

{% step %}
**Send Test Email**

Send a test email from your application to verify the connection.
{% endstep %}

{% step %}
**Analyze Results**

Review the captured email in your sandbox inbox.
{% endstep %}
{% endstepper %}

## Integration Methods

### SMTP Integration

Works with any application or framework:

{% tabs %}
{% tab title="Global" %}
```python
# Python example
import smtplib

server = smtplib.SMTP('sandbox.smtp.mailtrap.io', 2525)
server.login('username', 'password')
server.sendmail(from_addr, to_addr, message)
```
{% endtab %}

{% tab title="EU" %}
```python
# Python example
import smtplib

server = smtplib.SMTP('sandbox.smtp.eu.mailtrap.io', 2525)
server.login('username', 'password')
server.sendmail(from_addr, to_addr, message)
```
{% endtab %}
{% endtabs %}

### API Integration with Official SDKs

Full programmatic access with our official SDKs for all major languages:

**Node.js SDK:**

Requires the Mailtrap Node.js SDK 6.2.0 or later.

```javascript
import { MailtrapClient } from "mailtrap";

const client = new MailtrapClient({
  token: "YOUR_API_TOKEN",
  sandbox: true,
  sandboxId: SANDBOX_ID
});

// Send test email
await client.send({
  from: { email: "test@example.com" },
  to: [{ email: "user@example.com" }],
  subject: "Test Email",
  text: "Testing in sandbox"
});
```

**PHP SDK:**

```php
use Mailtrap\Config;
use Mailtrap\MailtrapClient;

$mailtrap = new MailtrapClient(new Config('YOUR_API_TOKEN'));

// Get sandbox messages
$response = $mailtrap->sandbox()
    ->messages(ACCOUNT_ID, SANDBOX_ID)
    ->getList();
```

**Available SDKs:**

* Node.js/TypeScript
* PHP
* Python
* Ruby
* Java
* Go
* .NET

### Email Address per Sandbox

Each sandbox automatically gets unique email addresses:

{% tabs %}
{% tab title="Global" %}
```
# Example addresses for your sandbox:
sandbox-12345@inbox.mailtrap.io
test-project-67890@inbox.mailtrap.io

# Test inbound email processing:
1. Send email to your sandbox address
2. Process received email via API/SDK or review in your Sandbox
3. Test reply handling and parsing
```
{% endtab %}

{% tab title="EU" %}
```
# Example addresses for your sandbox:
sandbox-12345@inbox.eu.mailtrap.io
test-project-67890@inbox.eu.mailtrap.io

# Test inbound email processing:
1. Send email to your sandbox address
2. Process received email via API/SDK or review in your Sandbox
3. Test reply handling and parsing
```
{% endtab %}
{% endtabs %}

### Framework Examples

Pre-configured for popular frameworks:

* Laravel
* Ruby on Rails
* Django
* Spring Boot
* others

## Testing Capabilities

### Email Validation

* **HTML Validation**: Check for rendering issues
* **Attachment Testing**: Validate file handling

### Deliverability Testing

* **Spam Score**: SpamAssassin scoring
* **Blacklist Check**: IP reputation verification
* **Header Analysis**: Technical validation

## Best Practices

### Environment Separation

* Use different sandboxes for dev, staging, QA
* Name sandboxes clearly (e.g., "iOS App - Dev")
* Document sandbox purposes

### Testing Strategy

* Test both happy path and edge cases
* Check mobile responsiveness
* Test with real data (safely)
* Automate repetitive tests

## Getting Started

{% columns %}
{% column %}
**Setup Guides**

* [Application Integration](setup/sandbox-smtp-integration.md)
* [Sandbox API](sandbox-api-integration.md)
* [Email Address Setup](email-address-per-sandbox.md)
{% endcolumn %}

{% column %}
**Testing Tools**

* [Email Inspector](testing/email-template.md)
* [HTML Check](testing/email-html.md)
* [Deliverability Tests](testing/spam-blacklist-reports.md)
* [Bounce Emulator](testing/bounce-rate.md)
{% endcolumn %}
{% endcolumns %}

## Support & Resources

* [Features and Limits](features-and-limits.md)
* [Sandbox Glossary](glossary.md)
* [FAQs](../faq.md)
* [Troubleshooting](troubleshooting.md)

## Next Steps

1. [**Create your first sandbox**](setup/) - Get started in minutes
2. [**Integrate with your app**](setup/sandbox-smtp-integration.md) - Configure SMTP settings
3. [**Test email templates**](testing/email-template.md) - Validate your emails
4. [**Share with team**](sharing-sandboxes.md) - Collaborate on testing
