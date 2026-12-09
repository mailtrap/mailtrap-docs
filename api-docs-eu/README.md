---
title: Mailtrap API Reference
description: Complete API documentation for the Mailtrap email platform
icon: code
---

# Overview

{% hint style="info" %}
These are the docs for accounts in the **EU region**. EU accounts use `eu.mailtrap.io`, `send.api.eu.mailtrap.io`, `bulk.api.eu.mailtrap.io` and `sandbox.api.eu.mailtrap.io`. Examples use cURL until the SDKs can target the EU region.
{% endhint %}

Welcome to the Mailtrap API documentation. Our APIs provide comprehensive access to email sending, testing, contact management, and account administration features.

The Mailtrap API follows REST principles. Authenticated users can interact with any endpoint using standard HTTP methods. All requests must be sent over HTTPS, as TLS encryption is enforced.

### LLM & AI Agent Integration

For AI assistants and coding agents: a structured, LLM-optimized version of this documentation is available at [https://docs.mailtrap.io/llms.txt](https://docs.mailtrap.io/llms.txt). It includes API routing instructions, endpoint summaries, and integration guidance formatted for accurate code generation.

## Documentation structure

The API documentation is organized into the following sections:

{% columns %}
{% column width="33.33333333333333%" %}
**Email Live Sending**

Endpoints to send transactional and [bulk](https://docs.mailtrap.io/email-api-smtp/setup/bulk-stream) (promotional) emails, as well as manage sending domains, suppressions, and delivery statistics.
{% endcolumn %}

{% column width="33.33333333333333%" %}
**Email Sandbox**

Endpoints for testing and inspecting emails in a safe environment.\
**Note**: Email Live Sending and Email Sandbox use different base URLs.
{% endcolumn %}

{% column %}
**Email Marketing**

Endpoints to manage [contacts](https://docs.mailtrap.io/email-marketing/contacts), send [email campaigns](https://docs.mailtrap.io/developers/eu/email-marketing/email-campaigns), and get [campaign stats](https://docs.mailtrap.io/developers/eu/email-marketing/campaign-stats).
{% endcolumn %}
{% endcolumns %}

{% columns %}
{% column %}
**Inbound**

Endpoints to receive incoming emails and manage inbound folders, inboxes, messages, and threads.
{% endcolumn %}

{% column %}
**Templates**

Endpoints to manage [email templates](https://docs.mailtrap.io/email-api-smtp/email-templates) used for email sending, email sandbox, and campaigns.
{% endcolumn %}

{% column %}
**Account Management**

Endpoints for programmatic management of account details and access permissions.
{% endcolumn %}
{% endcolumns %}

## Quick Start

{% stepper %}
{% step %}
**Get API Credentials**

1. Navigate to [API Tokens](https://eu.mailtrap.io/settings/api-tokens).
2. Generate a new API token with the required permissions.

{% hint style="info" %}
You must have a [verified domain](https://docs.mailtrap.io/email-api-smtp/setup/sending-domain) to send emails.

Keep your API token secure and never expose it in client-side code.
{% endhint %}
{% endstep %}

{% step %}
**Send your first email**

Below are minimal examples for sending an email:

{% tabs %}
{% tab title="cURL" %}
```bash
curl -X POST https://send.api.eu.mailtrap.io/api/send \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
    "from": {"email": "sender@example.com", "name": "Mailtrap Test"},
    "to": [{"email": "recipient@example.com"}],
    "subject": "Hello from Mailtrap",
    "text": "Plain text body"
  }'
```
{% endtab %}
{% endtabs %}
{% endstep %}
{% endstepper %}

### Email Sending Options

#### Transactional emails

Best suited for real-time, one-to-one emails triggered by user actions, such as:

* Order confirmations
* Password resets
* Account notifications
* System alerts
* Welcome emails

**Endpoint**:

`https://send.api.eu.mailtrap.io/api/send`

#### Bulk stream

Optimized for high-volume marketing and promotional campaigns, including:

* Newsletters
* Promotional campaigns
* Product announcements
* Marketing emails

**Endpoint**:

`https://bulk.api.eu.mailtrap.io/api/send`

#### Batch sending

Send up to **500** **emails** in a single API call. Useful for:

* Personalized notifications
* Event invitations
* Account updates
* Targeted campaigns

**Endpoints**:

* Transactional:\
  `https://send.api.eu.mailtrap.io/api/batch`
* Bulk:\
  `https://bulk.api.eu.mailtrap.io/api/batch`

### Testing with Email Sandbox

Before going to production, test your email integration using **Email Sandbox**. Sandbox accepts the same requests as production, so switching between testing and production only changes the endpoint.

We recommend using environment variables to manage the switch between Sandbox and Production modes.

{% tabs %}
{% tab title="cURL" %}
```bash
curl -X POST https://sandbox.api.eu.mailtrap.io/api/send/YOUR_SANDBOX_ID \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
    "from": {"email": "sender@example.com", "name": "Mailtrap Test"},
    "to": [{"email": "recipient@example.com"}],
    "subject": "Hello from Mailtrap Sandbox",
    "text": "Plain text body"
  }'
```
{% endtab %}
{% endtabs %}

#### How Sandbox works

Sandbox emails are captured in your Sandbox instead of being delivered to real recipients.

To find your **Sandbox ID**:

1. Open your Sandbox in Mailtrap.
2. Copy the ID from the Sandbox URL.

**Example**: `https://eu.mailtrap.io/sandboxes/2564102`\
Sandbox ID: **2564102**
