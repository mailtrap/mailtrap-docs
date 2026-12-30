---
title: Webhooks
description: >-
  Set up webhooks to receive real-time notifications about email deliverability
  events and account activities within your Mailtrap account.
---

# Webhooks

Webhooks allow you to receive all information about your deliverability and activities within your account (Audit Log) almost in real-time.

{% hint style="info" %}
IPv6 ranges are AWS-provided, not Mailtrap-owned, and they're available on request. [Contact our support team](../email-live-sending/troubleshooting/#contact-support).
{% endhint %}

### Event types

**Sending events:**

* **Delivery** - Email successfully delivered
* **Bounce** - Permanent delivery failure
* **Soft bounce** - Temporary failure (will retry)
* **Spam complaint** - Recipient reported spam
* **Unsubscribe** - Recipient unsubscribed from all emails of the sending domain, regardless of the email's subscription topic
* **Subscription preferences update** - Recipient changed their [subscription topic](../general/suppressions-list/subscription-topics-unsubscribe-groups.md) preferences on the Manage subscriptions page (Bulk Stream and Campaigns). Unsubscribing from all there also sends **Unsubscribe**
* **Open** - Email was opened
* **Click** - Link was clicked
* **Suspension** - Message suspended
* **Reject** - Message rejected

**Audit Log events (available for enterprise only):**

* User login events
* Profile updates
* Permission changes
* And more

### How to set up webhooks

{% @arcade/embed url="https://app.arcade.software/share/bsMCYFCdy3u6y16Ab4b5" flowId="bsMCYFCdy3u6y16Ab4b5" %}

{% stepper %}
{% step %}
Navigate to **Webhooks** and click the **Create New Webhook** button.
{% endstep %}

{% step %}
Enter a valid **Webhook URL**. Use a password and username as an extra security layer with basic authorization to prevent others from sending information to that endpoint. You can also use a token as a query parameter or use [webhook signature](https://docs.mailtrap.io/email-api-smtp/advanced/webhooks#webhook-signature-verification).
{% endstep %}

{% step %}
Choose the **Payload format** (JSON or JSON Lines).

Examples of payload:

{% tabs %}
{% tab title="JSON" %}
Events sent as a JSON object with an `events` array:

```json
{
  "events": [
    {"event": "delivery", "email": "user@example.com", ...}
  ]
}
```
{% endtab %}

{% tab title="JSON Lines" %}
Events sent as newline-delimited JSON:

```jsonl
{"event":"delivery","email":"user@example.com",...}
{"event":"open","email":"user@example.com",...}
```
{% endtab %}
{% endtabs %}
{% endstep %}

{% step %}
Select the webhooks area (**Audit Log,** **Email Live Sending, Inbound Inboxes, Campaigns** or **Reputation Monitor**).
{% endstep %}
{% endstepper %}

**If you choose Audit Log**, you will receive events related to all activities within your account that are supported by the Audit Log.

**If you choose Email Live Sending**, you'll also need to:

{% stepper %}
{% step %}
Choose the **Sending Stream** (Transactional or Bulk) for which you want to set up the webhooks.

{% hint style="info" %}
**Transactional Stream** is used to send user-triggered emails to one recipient at a time, while **Bulk Stream** is used to send promotional emails to multiple recipients at once.
{% endhint %}
{% endstep %}

{% step %}
Choose the **domain** you want to receive events' data for and select one or more [event types](../email-live-sending/analytics/statuses-and-events.md) by ticking the corresponding checkbox.

The **Subscription preferences update** event type is available for the Bulk Stream only. When you create or update a webhook [through the API](https://docs.mailtrap.io/developers/email-sending/webhooks), add `subscription_preferences_update` to its `event_types`.
{% endstep %}

{% step %}
Click the **Run Test** button to test the webhook setup. The code represents a dummy payload of the webhook structure and how to read it correctly. If your endpoint responds with a 200 code, you'll see a confirmation in the app. All other response codes show an error during a test.

{% hint style="info" %}
Popular ways to test webhooks outside your system include [Webhook.site](https://webhook.site/) and [Hookdeck Inspect](https://inspect.hookdeck.com/webhooks/mailtrap), though neither should be used for production.
{% endhint %}
{% endstep %}

{% step %}
If the tests are successful, click the **Save** button. All information will be sent to your webhook endpoint.

{% hint style="info" %}
To edit, pause, or delete an active webhook, go back to the Webhooks tab and select the webhook you want to change.
{% endhint %}
{% endstep %}
{% endstepper %}

**If you choose Campaigns**, you will receive events of the emails your [campaigns](/broken/pages/KQJeQwYsPTM10vTdzzLK) send, with their `campaign_id`. Their **Unsubscribe** events also reach the Bulk Stream webhooks of Email Live Sending. Events of [automation](../email-marketing/automations.md) emails go to Bulk Stream webhooks, not to Campaigns ones.

{% hint style="warning" %}
Mailtrap webhooks are delivered only on ports 443 (for HTTPS) or 80 (for HTTP). Please be sure to use these ports only.
{% endhint %}

### Receive events (JSON format)

Receive webhook events as a JSON object containing an array of events.

Set **Payload format: JSON** in your webhook settings.

Mailtrap sends a `POST` request to your webhook URL with events as a JSON object.

**Your endpoint should:**

* Accept `Content-Type: application/json`
* Return HTTP 200 to acknowledge receipt
* Process events asynchronously

#### Payload

**events** <mark style="color:$info;">one of\[]</mark> <mark style="color:blue;">optional</mark>

<details>

<summary><mark style="color:$info;">object · SendingWebhookEvent</mark> <mark style="color:blue;">optional</mark><br><mark style="color:$info;">Email lifecycle webhook event</mark></summary>

**event** <mark style="color:$info;">string · enum</mark> <mark style="color:$warning;">required</mark>\
<mark style="color:$info;">Event type</mark>\ <mark style="color:$info;">Possible values</mark>: `delivery` `open` `click` `unsubscribe` `subscription preferences update` `spam` `soft bounce` `bounce` `suspension` `reject`

**message\_id** <mark style="color:$info;">string</mark> <mark style="color:$warning;">required</mark>\
<mark style="color:$info;">Unique message ID</mark>

**sending\_stream** <mark style="color:$info;">string · enum</mark> <mark style="color:$warning;">required</mark>\
<mark style="color:$info;">Sending stream used</mark>\
<mark style="color:$info;">Possible values:</mark> `transactional` `bulk`

**email** <mark style="color:$info;">string</mark> <mark style="color:$warning;">required</mark>\
<mark style="color:$info;">Recipient email address</mark>

**sending\_domain\_name** <mark style="color:$info;">string</mark> <mark style="color:$warning;">required</mark>\
<mark style="color:$info;">Sending domain name</mark>

**category** <mark style="color:$info;">string</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">Category assigned when sending</mark>

**custom\_variables** <mark style="color:$info;">object</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">Custom variables from the email</mark>

* **Other properties** <mark style="color:$info;">string | number | boolean</mark> <mark style="color:$primary;">optional</mark>

**campaign\_id** <mark style="color:$info;">integer</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">Campaign ID (for events of campaign emails)</mark>

**subscription\_topic\_id** <mark style="color:$info;">integer</mark> <mark style="color:$primary;">optional</mark>\
[<mark style="color:$info;">Subscription topic</mark>](../general/suppressions-list/subscription-topics-unsubscribe-groups.md) <mark style="color:$info;">ID of the email (for campaign and automation emails that have a topic). On</mark> `unsubscribe` <mark style="color:$info;">events, only when the recipient unsubscribed on the Manage subscriptions page. It doesn't show which topics the recipient left or rejoined:</mark> `unsubscribe` <mark style="color:$info;">always covers all emails of the sending domain, and topic changes come in the</mark> `subscription_topics` <mark style="color:$info;">of</mark> `subscription preferences update` <mark style="color:$info;">events</mark>

**timestamp** <mark style="color:$info;">integer</mark> <mark style="color:$warning;">required</mark>\
<mark style="color:$info;">Unix epoch timestamp</mark>

**event\_id** <mark style="color:$info;">string</mark> <mark style="color:$warning;">required</mark>\
<mark style="color:$info;">Unique event ID (use for idempotency). An event that reaches more than one webhook, such as a campaign email's</mark> `unsubscribe`<mark style="color:$info;">, has the same ID on each</mark>

**reason** <mark style="color:$info;">string</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">Reason (for</mark> `suspension` <mark style="color:$info;">and</mark> `reject` <mark style="color:$info;">events)</mark>

**response** <mark style="color:$info;">string</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">Server response (for</mark> `soft bounce` <mark style="color:$info;">and</mark> `bounce` <mark style="color:$info;">events)</mark>

**response\_code** <mark style="color:$info;">integer</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">SMTP response code (for</mark> `soft bounce` <mark style="color:$info;">and</mark> `bounce` <mark style="color:$info;">events)</mark>

**bounce\_category** <mark style="color:$info;">string</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">Bounce category (for</mark> `soft bounce` <mark style="color:$info;">and</mark> `bounce` <mark style="color:$info;">events)</mark>

**ip** <mark style="color:$info;">string</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">User IP address (for</mark> `open`<mark style="color:$info;">,</mark> `click`<mark style="color:$info;">,</mark> `unsubscribe` <mark style="color:$info;">events)</mark>

**user\_agent** <mark style="color:$info;">string</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">User agent (for</mark> `open`<mark style="color:$info;">,</mark> `click`<mark style="color:$info;">,</mark> `unsubscribe` <mark style="color:$info;">events)</mark>

**url** <mark style="color:$info;">string</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">Clicked URL</mark> <mark style="color:$info;">(for</mark> `click` <mark style="color:$info;">events)</mark>

**domain\_id** <mark style="color:$info;">integer</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">Sending domain ID (for</mark> `subscription preferences update` <mark style="color:$info;">events)</mark>

**unsubscribed** <mark style="color:$info;">boolean</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">Whether the recipient is unsubscribed from all (for</mark> `subscription preferences update` <mark style="color:$info;">events).</mark> `true` <mark style="color:$info;">overrides the statuses in</mark> `subscription_topics`

**subscription\_topics** <mark style="color:$info;">object\[]</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">The recipient's status for each topic on the Manage subscriptions page (for</mark> `subscription preferences update` <mark style="color:$info;">events). Topic preferences belong to the sending domain: these statuses apply to the domain in</mark> `domain_id` <mark style="color:$info;">only</mark>

* **subscription\_topic\_id** <mark style="color:$info;">integer</mark> <mark style="color:$warning;">required</mark>\
  <mark style="color:$info;">Subscription topic ID</mark>
* **status** <mark style="color:$info;">string · enum</mark> <mark style="color:$warning;">required</mark>\
  <mark style="color:$info;">Topic status</mark>\ <mark style="color:$info;">Possible values:</mark> `subscribed` `unsubscribed`

</details>

<details>

<summary><mark style="color:$info;">object · ActivityLogWebhookEvent</mark> <mark style="color:$primary;">optional</mark><br><mark style="color:$info;">Account activity webhook event (Enterprise only)</mark></summary>

**event** <mark style="color:$info;">string</mark> <mark style="color:$warning;">required</mark>\
<mark style="color:$info;">Activity log event type</mark>\ <mark style="color:$info;">Example:</mark> `activity_log.user.updated`

**description** <mark style="color:$info;">string</mark> <mark style="color:$warning;">required</mark>\
<mark style="color:$info;">User-friendly event description</mark>\ <mark style="color:$info;">Example:</mark> `updated the user profile`

**actor** <mark style="color:$info;">object</mark> <mark style="color:$warning;">required</mark>\
<mark style="color:$info;">User or system that performed the action</mark>

* **id** <mark style="color:$info;">integer</mark> <mark style="color:$primary;">optional</mark>\
  <mark style="color:$info;">Actor ID</mark>\ <mark style="color:$info;">Example:</mark> `1`
* **type** <mark style="color:$info;">string · enum</mark> <mark style="color:$primary;">optional</mark>\
  <mark style="color:$info;">Actor type</mark>\ <mark style="color:$info;">Possible values:</mark> `user` `api_token`
* **name** <mark style="color:$info;">string</mark> <mark style="color:$primary;">optional</mark>\
  <mark style="color:$info;">Actor name</mark>\ <mark style="color:$info;">Example:</mark> `John Doe`

**resource** <mark style="color:$info;">object</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">Affected resource (optional)</mark>

* **id** <mark style="color:$info;">string</mark> <mark style="color:$primary;">optional</mark>\
  <mark style="color:$info;">Resource ID</mark>\ <mark style="color:$info;">Example:</mark> `1`
* **type** <mark style="color:$info;">string · enum</mark> <mark style="color:$primary;">optional</mark>\
  <mark style="color:$info;">Resource type</mark>\ <mark style="color:$info;">Possible values:</mark> `user` `api_token` `billing` `account` `sso_config` `sending_domain` `project` `inbox` `contact_list` <kbd>contact\_field</kbd> `contact_segment`
* **name** <mark style="color:$info;">string</mark> <mark style="color:$primary;">optional</mark>\
  <mark style="color:$info;">Resource name</mark>\ <mark style="color:$info;">Example:</mark> `John Doe`

**changes** <mark style="color:$info;">object</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">Changes made (optional)</mark>\ <mark style="color:$info;">Example:</mark> `{"name":{"from":"John","to":"John Doe"}}`

* **Other properties** <mark style="color:$info;">object</mark> <mark style="color:$primary;">optional</mark>

**timestamp** <mark style="color:$info;">integer</mark> <mark style="color:$warning;">required</mark>\
<mark style="color:$info;">Unix epoch timestamp</mark>\ <mark style="color:$info;">Example:</mark> `1735830138`

</details>

**Responses**

| <mark style="color:$success;">`200`</mark> | Return 200 to acknowledge successful receipt                     |
| ------------------------------------------ | ---------------------------------------------------------------- |
| <mark style="color:$danger;">`500`</mark>  | Any other status triggers retry (every 5 min, up to 35 attempts) |

**Payload**

{% tabs %}
{% tab title="Delivery" %}
```json
{
  "events": [
    {
      "event": "delivery",
      "timestamp": 1728669700,
      "sending_stream": "transactional",
      "category": "Password reset",
      "custom_variables": {
        "user_id": "123"
      },
      "message_id": "1df37d17-0286-4d8b-8edf-bc4ec5be86e6",
      "email": "receiver@example.com",
      "event_id": "bede7236-2284-43d6-a953-1fdcafd0fdbc",
      "sending_domain_name": "examplesender.com"
    }
  ]
}
```
{% endtab %}

{% tab title="Bounce" %}
```json
{
  "events": [
    {
      "event": "bounce",
      "timestamp": 1728669700,
      "sending_stream": "transactional",
      "message_id": "1df37d17-0286-4d8b-8edf-bc4ec5be86e6",
      "email": "receiver@example.com",
      "event_id": "bede7236-2284-43d6-a953-1fdcafd0fdbc",
      "response": "[CS01] Message rejected due to local policy",
      "response_code": 555,
      "bounce_category": "spam",
      "sending_domain_name": "examplesender.com"
    }
  ]
}
```
{% endtab %}

{% tab title="Soft Bounce" %}
```json
{
  "events": [
    {
      "event": "soft bounce",
      "timestamp": 1728669700,
      "sending_stream": "transactional",
      "message_id": "1df37d17-0286-4d8b-8edf-bc4ec5be86e6",
      "email": "receiver@example.com",
      "event_id": "bede7236-2284-43d6-a953-1fdcafd0fdbc",
      "response": "4.7.1 Temporary error, please retry",
      "response_code": 451,
      "bounce_category": "greylisting",
      "sending_domain_name": "examplesender.com"
    }
  ]
}
```
{% endtab %}

{% tab title="Spam" %}
```json
{
  "events": [
    {
      "event": "spam",
      "timestamp": 1728669700,
      "sending_stream": "transactional",
      "message_id": "1df37d17-0286-4d8b-8edf-bc4ec5be86e6",
      "email": "receiver@example.com",
      "event_id": "bede7236-2284-43d6-a953-1fdcafd0fdbc",
      "sending_domain_name": "examplesender.com"
    }
  ]
}
```
{% endtab %}

{% tab title="Suspension" %}
```json
{
  "events": [
    {
      "event": "suspension",
      "timestamp": 1728669700,
      "sending_stream": "transactional",
      "message_id": "1df37d17-0286-4d8b-8edf-bc4ec5be86e6",
      "email": "receiver@example.com",
      "event_id": "bede7236-2284-43d6-a953-1fdcafd0fdbc",
      "reason": "Your account has reached its daily sending limit.",
      "sending_domain_name": "examplesender.com"
    }
  ]
}
```
{% endtab %}

{% tab title="Reject" %}
```json
{
  "events": [
    {
      "event": "reject",
      "timestamp": 1728669700,
      "sending_stream": "transactional",
      "message_id": "1df37d17-0286-4d8b-8edf-bc4ec5be86e6",
      "email": "receiver@example.com",
      "event_id": "bede7236-2284-43d6-a953-1fdcafd0fdbc",
      "reason": "Recipient in suppression list. Reason: unsubscription",
      "sending_domain_name": "examplesender.com"
    }
  ]
}
```
{% endtab %}

{% tab title="Open" %}
```json
{
  "events": [
    {
      "event": "open",
      "timestamp": 1728669700,
      "sending_stream": "transactional",
      "message_id": "1df37d17-0286-4d8b-8edf-bc4ec5be86e6",
      "email": "receiver@example.com",
      "event_id": "bede7236-2284-43d6-a953-1fdcafd0fdbc",
      "ip": "127.138.158.185",
      "user_agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
      "sending_domain_name": "examplesender.com"
    }
  ]
}
```
{% endtab %}

{% tab title="Click" %}
```json
{
  "events": [
    {
      "event": "click",
      "timestamp": 1728669700,
      "sending_stream": "transactional",
      "message_id": "1df37d17-0286-4d8b-8edf-bc4ec5be86e6",
      "email": "receiver@example.com",
      "event_id": "bede7236-2284-43d6-a953-1fdcafd0fdbc",
      "ip": "142.86.27.2",
      "user_agent": "Mozilla/5.0 (Windows NT x.y; Win64; x64)",
      "url": "https://mailtrap.io/email-api",
      "sending_domain_name": "examplesender.com"
    }
  ]
}
```
{% endtab %}

{% tab title="Unsubscribe" %}
```json
{
  "events": [
    {
      "event": "unsubscribe",
      "timestamp": 1728669700,
      "sending_stream": "transactional",
      "message_id": "1df37d17-0286-4d8b-8edf-bc4ec5be86e6",
      "email": "receiver@example.com",
      "event_id": "bede7236-2284-43d6-a953-1fdcafd0fdbc",
      "sending_domain_name": "examplesender.com"
    }
  ]
}
```
{% endtab %}

{% tab title="Subscription Preferences Update" %}
```json
{
  "events": [
    {
      "event": "subscription preferences update",
      "timestamp": 1728670000,
      "sending_stream": "bulk",
      "campaign_id": 1234,
      "message_id": "1df37d17-0286-4d8b-8edf-bc4ec5be86e6",
      "email": "receiver@example.com",
      "event_id": "4c2e8a91-6f3d-4b7e-9a15-d8c03b6e2f47",
      "subscription_topic_id": 12,
      "sending_domain_name": "examplesender.com",
      "domain_id": 3,
      "unsubscribed": false,
      "subscription_topics": [
        {
          "subscription_topic_id": 12,
          "status": "unsubscribed"
        },
        {
          "subscription_topic_id": 15,
          "status": "subscribed"
        }
      ]
    }
  ]
}
```
{% endtab %}

{% tab title="Audit Log User Login" %}
```json
{
  "events": [
    {
      "event": "activity_log.user.login",
      "description": "logged in with SSO",
      "actor": {
        "id": 1,
        "type": "user",
        "name": "John Doe"
      },
      "timestamp": 1735830138
    }
  ]
}
```
{% endtab %}

{% tab title="Audit Log: Profile Update" %}
```json
{
  "events": [
    {
      "event": "activity_log.user.updated",
      "description": "updated the user profile",
      "actor": {
        "id": 1,
        "type": "user",
        "name": "John Doe"
      },
      "resource": {
        "id": "1",
        "type": "user",
        "name": "John Doe"
      },
      "changes": {
        "name": {
          "from": "John",
          "to": "John Doe"
        }
      },
      "timestamp": 1735830138
    }
  ]
}
```
{% endtab %}
{% endtabs %}

### Receive events (JSON Lines format)

Mailtrap sends a `POST` request to your webhook URL with events in [JSON Lines](https://jsonlines.org/) format.

Each line is a separate JSON object. Parse line by line.

**Your endpoint should:**

* Accept `Content-Type: application/jsonl`
* Return HTTP 200 to acknowledge receipt
* Process events asynchronously

**Payload**

<details>

<summary><mark style="color:$info;">object · SendingWebhookEvent</mark> <mark style="color:blue;">optional</mark><br><mark style="color:$info;">Email lifecycle webhook event</mark></summary>

**event** <mark style="color:$info;">string · enum</mark> <mark style="color:$warning;">required</mark>\
<mark style="color:$info;">Event type</mark>\ <mark style="color:$info;">Possible values</mark>: `delivery` `open` `click` `unsubscribe` `subscription preferences update` `spam` `soft bounce` `bounce` `suspension` `reject`

**message\_id** <mark style="color:$info;">string</mark> <mark style="color:$warning;">required</mark>\
<mark style="color:$info;">Unique message ID</mark>

**sending\_stream** <mark style="color:$info;">string · enum</mark> <mark style="color:$warning;">required</mark>\
<mark style="color:$info;">Sending stream used</mark>\
<mark style="color:$info;">Possible values:</mark> `transactional` `bulk`

**email** <mark style="color:$info;">string</mark> <mark style="color:$warning;">required</mark>\
<mark style="color:$info;">Recipient email address</mark>

**sending\_domain\_name** <mark style="color:$info;">string</mark> <mark style="color:$warning;">required</mark>\
<mark style="color:$info;">Sending domain name</mark>

**category** <mark style="color:$info;">string</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">Category assigned when sending</mark>

**custom\_variables** <mark style="color:$info;">object</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">Custom variables from the email</mark>

* **Other properties** <mark style="color:$info;">string | number | boolean</mark> <mark style="color:$primary;">optional</mark>

**campaign\_id** <mark style="color:$info;">integer</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">Campaign ID (for events of campaign emails)</mark>

**subscription\_topic\_id** <mark style="color:$info;">integer</mark> <mark style="color:$primary;">optional</mark>\
[<mark style="color:$info;">Subscription topic</mark>](../general/suppressions-list/subscription-topics-unsubscribe-groups.md) <mark style="color:$info;">ID of the email (for campaign and automation emails that have a topic). On</mark> `unsubscribe` <mark style="color:$info;">events, only when the recipient unsubscribed on the Manage subscriptions page. It doesn't show which topics the recipient left or rejoined:</mark> `unsubscribe` <mark style="color:$info;">always covers all emails of the sending domain, and topic changes come in the</mark> `subscription_topics` <mark style="color:$info;">of</mark> `subscription preferences update` <mark style="color:$info;">events</mark>

**timestamp** <mark style="color:$info;">integer</mark> <mark style="color:$warning;">required</mark>\
<mark style="color:$info;">Unix epoch timestamp</mark>

**event\_id** <mark style="color:$info;">string</mark> <mark style="color:$warning;">required</mark>\
<mark style="color:$info;">Unique event ID (use for idempotency). An event that reaches more than one webhook, such as a campaign email's</mark> `unsubscribe`<mark style="color:$info;">, has the same ID on each</mark>

**reason** <mark style="color:$info;">string</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">Reason (for</mark> `suspension` <mark style="color:$info;">and</mark> `reject` <mark style="color:$info;">events)</mark>

**response** <mark style="color:$info;">string</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">Server response (for</mark> `soft bounce` <mark style="color:$info;">and</mark> `bounce` <mark style="color:$info;">events)</mark>

**response\_code** <mark style="color:$info;">integer</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">SMTP response code (for</mark> `soft bounce` <mark style="color:$info;">and</mark> `bounce` <mark style="color:$info;">events)</mark>

**bounce\_category** <mark style="color:$info;">string</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">Bounce category (for</mark> `soft bounce` <mark style="color:$info;">and</mark> `bounce` <mark style="color:$info;">events)</mark>

**ip** <mark style="color:$info;">string</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">User IP address (for</mark> `open`<mark style="color:$info;">,</mark> `click`<mark style="color:$info;">,</mark> `unsubscribe` <mark style="color:$info;">events)</mark>

**user\_agent** <mark style="color:$info;">string</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">User agent (for</mark> `open`<mark style="color:$info;">,</mark> `click`<mark style="color:$info;">,</mark> `unsubscribe` <mark style="color:$info;">events)</mark>

**url** <mark style="color:$info;">string</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">Clicked URL</mark> <mark style="color:$info;">(for</mark> `click` <mark style="color:$info;">events)</mark>

**domain\_id** <mark style="color:$info;">integer</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">Sending domain ID (for</mark> `subscription preferences update` <mark style="color:$info;">events)</mark>

**unsubscribed** <mark style="color:$info;">boolean</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">Whether the recipient is unsubscribed from all (for</mark> `subscription preferences update` <mark style="color:$info;">events).</mark> `true` <mark style="color:$info;">overrides the statuses in</mark> `subscription_topics`

**subscription\_topics** <mark style="color:$info;">object\[]</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">The recipient's status for each topic on the Manage subscriptions page (for</mark> `subscription preferences update` <mark style="color:$info;">events). Topic preferences belong to the sending domain: these statuses apply to the domain in</mark> `domain_id` <mark style="color:$info;">only</mark>

* **subscription\_topic\_id** <mark style="color:$info;">integer</mark> <mark style="color:$warning;">required</mark>\
  <mark style="color:$info;">Subscription topic ID</mark>
* **status** <mark style="color:$info;">string · enum</mark> <mark style="color:$warning;">required</mark>\
  <mark style="color:$info;">Topic status</mark>\ <mark style="color:$info;">Possible values:</mark> `subscribed` `unsubscribed`

</details>

<details>

<summary><mark style="color:$info;">object · ActivityLogWebhookEvent</mark> <mark style="color:$primary;">optional</mark><br><mark style="color:$info;">Account activity webhook event (Enterprise only)</mark></summary>

**event** <mark style="color:$info;">string</mark> <mark style="color:$warning;">required</mark>\
<mark style="color:$info;">Activity log event type</mark>\ <mark style="color:$info;">Example:</mark> `activity_log.user.updated`

**description** <mark style="color:$info;">string</mark> <mark style="color:$warning;">required</mark>\
<mark style="color:$info;">User-friendly event description</mark>\ <mark style="color:$info;">Example:</mark> `updated the user profile`

**actor** <mark style="color:$info;">object</mark> <mark style="color:$warning;">required</mark>\
<mark style="color:$info;">User or system that performed the action</mark>

* **id** <mark style="color:$info;">integer</mark> <mark style="color:$primary;">optional</mark>\
  <mark style="color:$info;">Actor ID</mark>\ <mark style="color:$info;">Example:</mark> `1`
* **type** <mark style="color:$info;">string · enum</mark> <mark style="color:$primary;">optional</mark>\
  <mark style="color:$info;">Actor type</mark>\ <mark style="color:$info;">Possible values:</mark> `user` `api_token`
* **name** <mark style="color:$info;">string</mark> <mark style="color:$primary;">optional</mark>\
  <mark style="color:$info;">Actor name</mark>\ <mark style="color:$info;">Example:</mark> `John Doe`

**resource** <mark style="color:$info;">object</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">Affected resource (optional)</mark>

* **id** <mark style="color:$info;">string</mark> <mark style="color:$primary;">optional</mark>\
  <mark style="color:$info;">Resource ID</mark>\ <mark style="color:$info;">Example:</mark> `1`
* **type** <mark style="color:$info;">string · enum</mark> <mark style="color:$primary;">optional</mark>\
  <mark style="color:$info;">Resource type</mark>\ <mark style="color:$info;">Possible values:</mark> `user` `api_token` `billing` `account` `sso_config` `sending_domain` `project` `inbox` `contact_list` <kbd>contact\_field</kbd> `contact_segment`
* **name** <mark style="color:$info;">string</mark> <mark style="color:$primary;">optional</mark>\
  <mark style="color:$info;">Resource name</mark>\ <mark style="color:$info;">Example:</mark> `John Doe`

**changes** <mark style="color:$info;">object</mark> <mark style="color:$primary;">optional</mark>\
<mark style="color:$info;">Changes made (optional)</mark>\ <mark style="color:$info;">Example:</mark> `{"name":{"from":"John","to":"John Doe"}}`

* **Other properties** <mark style="color:$info;">object</mark> <mark style="color:$primary;">optional</mark>

**timestamp** <mark style="color:$info;">integer</mark> <mark style="color:$warning;">required</mark>\
<mark style="color:$info;">Unix epoch timestamp</mark>\ <mark style="color:$info;">Example:</mark> `1735830138`

</details>

**Responses**

| <mark style="color:$success;">`200`</mark> | Return 200 to acknowledge successful receipt                     |
| ------------------------------------------ | ---------------------------------------------------------------- |
| <mark style="color:$danger;">`500`</mark>  | Any other status triggers retry (every 5 min, up to 35 attempts) |

**Payload**

{% tabs %}
{% tab title="Delivery events" %}
```jsonl
{"event":"delivery","timestamp":1728669927,"sending_stream":"transactional","category":"Password reset","message_id":"1df37d17-0286-4d8b-8edf-bc4ec5be86e6","email":"receiver@example.com","event_id":"bede7236-2284-43d6-a953-1fdcafd0fdbc","sending_domain_name":"examplesender.com"}
{"event":"delivery","timestamp":1728669927,"sending_stream":"transactional","category":"Email confirmation","message_id":"ca7974af-7212-42aa-99fb-cc4742d0658b","email":"another@example.com","event_id":"657b8544-6a95-4c47-997f-6e47922a5052","sending_domain_name":"examplesender.com"}
```
{% endtab %}

{% tab title="Bounce events" %}
```jsonl
{"event":"bounce","timestamp":1728669927,"sending_stream":"transactional","message_id":"1df37d17-0286-4d8b-8edf-bc4ec5be86e6","email":"receiver@example.com","event_id":"bede7236-2284-43d6-a953-1fdcafd0fdbc","response":"[CS01] Message rejected","response_code":555,"bounce_category":"spam","sending_domain_name":"examplesender.com"}
```
{% endtab %}

{% tab title="Mixed events" %}
```jsonl
{"event":"delivery","timestamp":1728669927,"message_id":"abc-123","email":"user1@example.com","event_id":"evt-1","sending_stream":"transactional","sending_domain_name":"example.com"}
{"event":"open","timestamp":1728669930,"message_id":"abc-123","email":"user1@example.com","event_id":"evt-2","sending_stream":"transactional","ip":"192.168.1.1","sending_domain_name":"example.com"}
{"event":"click","timestamp":1728669935,"message_id":"abc-123","email":"user1@example.com","event_id":"evt-3","sending_stream":"transactional","url":"https://example.com","sending_domain_name":"example.com"}
```
{% endtab %}

{% tab title="Subscription preferences update events" %}
```jsonl
{"event":"delivery","timestamp":1728669927,"sending_stream":"bulk","campaign_id":1234,"message_id":"1df37d17-0286-4d8b-8edf-bc4ec5be86e6","email":"receiver@example.com","event_id":"bede7236-2284-43d6-a953-1fdcafd0fdbc","subscription_topic_id":12,"sending_domain_name":"examplesender.com"}
{"event":"subscription preferences update","timestamp":1728670227,"sending_stream":"bulk","campaign_id":1234,"message_id":"1df37d17-0286-4d8b-8edf-bc4ec5be86e6","email":"receiver@example.com","event_id":"4c2e8a91-6f3d-4b7e-9a15-d8c03b6e2f47","subscription_topic_id":12,"sending_domain_name":"examplesender.com","domain_id":3,"unsubscribed":false,"subscription_topics":[{"subscription_topic_id":12,"status":"unsubscribed"},{"subscription_topic_id":15,"status":"subscribed"}]}
{"event":"reject","timestamp":1728670527,"sending_stream":"bulk","campaign_id":1240,"message_id":"b5d17e3c-0a92-4f68-8c4b-71e2f9a3d056","email":"receiver@example.com","event_id":"3f1c2b8e-9d4a-4e6f-8b7c-2a5d9e0f1c34","reason":"Recipient in suppression list. Reason: topic unsubscription","subscription_topic_id":12,"sending_domain_name":"examplesender.com"}
{"event":"unsubscribe","timestamp":1728670827,"sending_stream":"bulk","campaign_id":1234,"message_id":"7e1a9c3b-52d4-4f8e-a6b0-3c9d2e8f1a47","email":"another@example.com","event_id":"9d4f1c2e-7a8b-4e5f-9c0d-1a2b3c4d5e6f","subscription_topic_id":12,"sending_domain_name":"examplesender.com"}
{"event":"subscription preferences update","timestamp":1728670827,"sending_stream":"bulk","campaign_id":1234,"message_id":"7e1a9c3b-52d4-4f8e-a6b0-3c9d2e8f1a47","email":"another@example.com","event_id":"3b8e6f2a-1c9d-4a7b-8e5f-0d2c4b6a8e91","subscription_topic_id":12,"sending_domain_name":"examplesender.com","domain_id":3,"unsubscribed":true,"subscription_topics":[{"subscription_topic_id":12,"status":"subscribed"},{"subscription_topic_id":15,"status":"subscribed"}]}
```
{% endtab %}
{% endtabs %}

### Audit Log event structure

Audit Log events include the following fields:

* **event** — The event type
  * Example: `activity_log.user.updated`
* **description** — The event description. Meant to be a user-friendly representation of the event type.
  * Example: `updated the user profile`
* **actor** — Object representing the actor who executed the action or if the action was performed by the system actor.
  * Example: `{"id":1,"type":"user","name":"Jack"}` or `{"name":"Mailtrap"}`
* **resource** — Optional object representing the resource affected by the action
  * Example: `{"id":17,"type":"sandbox","name":"Main"}`
* **changes** — Optional object representing the changes made to the resource
  * Example: `{"name":{"from":"John","to":"John Doe"}}`
* **timestamp** — The timestamp in Unix epoch format
  * Example: `1735830138`

All stats are built on the events, and you get most event information from the Mailtrap UI.

### Retry schedule and batches

#### Retry schedule

If your endpoint is down and doesn't respond with 200 OK, we'll retry multiple times. The scheduling logic is as follows:

* **Retry** - every 5 minutes, up to 35 delivery attempts in total. If an event still hasn't received a 200 OK after the last attempt, we'll pause the webhook and notify you by email. You'll need to check its settings and resume it manually.
* **Timeout** - 30 seconds. If your endpoint doesn't respond within that time, the webhook event batch will go to the retry schedule.

#### Batches

Webhooks are delivered in batches, so a single request can contain multiple events. This reduces the number of requests to your endpoint and lowers load on your infrastructure.

Mailtrap can include up to 500 events per delivery. Events are collected and sent every 30 seconds (if there are events to deliver).

The batch format depends on the webhook payload type you choose:

* **JSON**: events are sent as a JSON array in a single payload.
* **JSON Lines**: events are sent as one JSON object per line (not wrapped in an array).

### Webhook Signature Verification

Mailtrap signs all webhook requests to ensure they originate from Mailtrap and haven't been tampered with.

#### Overview

Mailtrap uses [HMAC-SHA256](https://tools.ietf.org/html/rfc2104) to sign webhook payloads. Each webhook has a unique signing secret that you can use to verify the authenticity of incoming requests.

### How it works

* Signature Header – Mailtrap includes a \`Mailtrap-Signature\` header in every webhook request.
* Signature Algorithm – The signature is computed using HMAC-SHA256.
* Signature Format – The signature is a hexadecimal-encoded string.
* Signing Secret – Each webhook has a unique signing secret (32 hex characters).

### Getting your signing secret

The signing secret is automatically generated when you create a webhook. You can view and manage your signing secret in the Mailtrap UI:

{% stepper %}
{% step %}
#### Find the webhook you want to configure in to your webhooks settings

<figure><img src="../.gitbook/assets/Screenshot 2026-01-26 at 11.40.11.png" alt=""><figcaption></figcaption></figure>
{% endstep %}

{% step %}
#### The signing secret will be displayed in the webhook details

<figure><img src="../.gitbook/assets/Screenshot 2026-01-26 at 11.18.14.png" alt=""><figcaption></figcaption></figure>

Then, you can:

* Copy the secret to use in your verification code.
* Reset it at any time from the UI if you wish to (i.e., for security reasons).

**Important**: When you reset the signing secret, the old secret becomes invalid immediately. Make sure to update your verification code with the new secret.
{% endstep %}
{% endstepper %}

#### Verifying the signature

To verify a webhook signature, you need to:

1. Extract the \`Mailtrap-Signature\` header from the incoming request
2. Get the raw request body (as bytes/string, not parsed JSON)
3. Compute HMAC-SHA256 using your signing secret and the raw body
4. Compare the computed signature with the header value using a constant-time comparison

**Important notes:**

* **Use the raw request body** – Do not parse the JSON first. Use the raw bytes/string exactly as received.
* **Constant-time comparison** – Always use a constant-time comparison function to prevent timing attacks.
* `Content-Type` – The signature is computed on the raw body regardless of Content-Type (JSON or JSONL)

#### Code examples

{% tabs %}
{% tab title="Ruby" %}
```ruby
ruby
require 'openssl'

def verify_webhook_signature(request_body, signature_header, signing_secret)
  return false if signature_header.blank? || request_body.blank?
  
  computed_signature = OpenSSL::HMAC.hexdigest(
    OpenSSL::Digest.new('sha256'),
    signing_secret,
    request_body
  )
  
  # Use secure_compare for constant-time comparison
  Rack::Utils.secure_compare(computed_signature, signature_header)
end
```
{% endtab %}

{% tab title="Rails controller" %}
```ruby
def webhook_received
  signature = request.headers['Mailtrap-Signature']
  body = request.raw_post
  signing_secret = 'your_signing_secret_here'
  
  unless verify_webhook_signature(body, signature, signing_secret)
    head :bad_request
    return
  end
  
  # Process the webhook...
end
```
{% endtab %}

{% tab title="Python" %}
```python
import hmac
import hashlib

def verify_webhook_signature(request_body, signature_header, signing_secret):
    if not signature_header or not request_body:
        return False
    
    computed_signature = hmac.new(
        signing_secret.encode('utf-8'),
        request_body.encode('utf-8'),
        hashlib.sha256
    ).hexdigest()
    
    # Use hmac.compare_digest for constant-time comparison
    return hmac.compare_digest(computed_signature, signature_header)
```
{% endtab %}

{% tab title="Flask" %}
```python
from flask import request

@app.route('/webhook', methods=['POST'])
def webhook_received():
    signature = request.headers.get('Mailtrap-Signature')
    body = request.get_data(as_text=True)
    signing_secret = 'your_signing_secret_here'
    
    if not verify_webhook_signature(body, signature, signing_secret):
        return '', 400
    
    # Process the webhook...
    return '', 200
```
{% endtab %}

{% tab title="Node.js / Express" %}
```javascript
const crypto = require('crypto');

function verifyWebhookSignature(requestBody, signatureHeader, signingSecret) {
  if (!signatureHeader || !requestBody) {
    return false;
  }
  
  const computedSignature = crypto
    .createHmac('sha256', signingSecret)
    .update(requestBody, 'utf8')
    .digest('hex');
  
  // Use crypto.timingSafeEqual for constant-time comparison
  const signatureBuffer = Buffer.from(signatureHeader, 'hex');
  const computedBuffer = Buffer.from(computedSignature, 'hex');
  
  if (signatureBuffer.length !== computedBuffer.length) {
    return false;
  }
  
  return crypto.timingSafeEqual(signatureBuffer, computedBuffer);
}

// Usage in Express
app.post('/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  const signature = req.headers['mailtrap-signature'];
  const body = req.body.toString('utf8');
  const signingSecret = 'your_signing_secret_here';
  
  if (!verifyWebhookSignature(body, signature, signingSecret)) {
    return res.status(400).send('Invalid signature');
  }
  
  // Process the webhook...
  res.status(200).send('OK');
});
```
{% endtab %}

{% tab title="Express" %}
```javascript
app.post('/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  const signature = req.headers['mailtrap-signature'];
  const body = req.body.toString('utf8');
  const signingSecret = 'your_signing_secret_here';
  
  if (!verifyWebhookSignature(body, signature, signingSecret)) {
    return res.status(400).send('Invalid signature');
  }
  
  // Process the webhook...
  res.status(200).send('OK');
});
```
{% endtab %}

{% tab title="PHP" %}
```php
<?php

function verifyWebhookSignature($requestBody, $signatureHeader, $signingSecret) {
    if (empty($signatureHeader) || empty($requestBody)) {
        return false;
    }
    
    $computedSignature = hash_hmac('sha256', $requestBody, $signingSecret);
    
    // Use hash_equals for constant-time comparison
    return hash_equals($computedSignature, $signatureHeader);
}

// Usage
$signature = $_SERVER['HTTP_MAILTRAP_SIGNATURE'] ?? '';
$body = file_get_contents('php://input');
$signingSecret = 'your_signing_secret_here';

if (!verifyWebhookSignature($body, $signature, $signingSecret)) {
    http_response_code(400);
    exit;
}

// Process the webhook...
```
{% endtab %}

{% tab title="Go" %}
```go
package main

import (
    "crypto/hmac"
    "crypto/sha256"
    "encoding/hex"
    "net/http"
    "strings"
)

func verifyWebhookSignature(requestBody []byte, signatureHeader, signingSecret string) bool {
    if signatureHeader == "" || len(requestBody) == 0 {
        return false
    }
    
    mac := hmac.New(sha256.New, []byte(signingSecret))
    mac.Write(requestBody)
    computedSignature := hex.EncodeToString(mac.Sum(nil))
    
    // Use hmac.Equal for constant-time comparison
    return hmac.Equal([]byte(computedSignature), []byte(signatureHeader))
}
```
{% endtab %}

{% tab title="HTTP Handler" %}
```http
func webhookHandler(w http.ResponseWriter, r *http.Request) {
    signature := r.Header.Get("Mailtrap-Signature")
    body, _ := io.ReadAll(r.Body)
    signingSecret := "your_signing_secret_here"
    
    if !verifyWebhookSignature(body, signature, signingSecret) {
        w.WriteHeader(http.StatusBadRequest)
        return
    }
    
    // Process the webhook...
    w.WriteHeader(http.StatusOK)
}
```
{% endtab %}
{% endtabs %}

#### Security best practices

* **Always verify signatures** – Never process webhooks without verifying the signature first.
* **Store secrets securely** – Keep your signing secrets in environment variables or secure secret management systems.
* **Use constant-time comparison** – Always use constant-time comparison functions to prevent timing attacks.
* **Handle missing headers gracefully** – If the signature header is missing, reject the request.
* **Rotate secrets when compromised** – If you suspect a secret has been compromised, reset it immediately in the Mailtrap UI.

#### Troubleshooting

<details>

<summary>Signature verification fails</summary>

* **Check the raw body** – Make sure you're using the raw request body, not parsed JSON.
* **Verify encoding** – Ensure you're handling UTF-8 encoding correctly.
* **Check secret** – Confirm you're using the correct signing secret for the webhook.
* **Header name** – The header is case-insensitive, but ensure you're reading it correctly (\`Mailtrap-Signature\`).

</details>

<details>

<summary>Signature header is missing</summary>

* This could indicate the request is not from Mailtrap
* Reject the request with a 400 Bad Request status

</details>

<details>

<summary>Different payload formats</summary>

* The signature is computed on the raw body regardless of payload format (JSON or JSONL)
* Both formats use the same verification process

</details>

<details>

<summary>Can’t create a webhook or getting a 403 error?</summary>

You might need different account permissions, and the permissions you need depend on the webhook’s scope:

* **One sending domain**: You need administrative access to that domain, or account-level administrative access.
* **All sending domains**: You need account-level administrative access. Having Domain Admin access to several domains does not grant account-wide webhook management.
* **Other webhook areas**: Ask your Account Owner or Account Admin to check your access for the selected area.

If the _Create New Webhook_ button is missing, ask an administrator to review your permissions.

If the creation form opens but saving returns 403 Forbidden, check the selected domain and webhook area. You may have permission to create a webhook for one domain, but not for the scope you selected.

For API requests, also check the permissions assigned to the API token.

</details>

<details>

<summary>The webhook test succeeds, but I don’t receive a Bounce event</summary>

A successful _**Run Test**_ confirms that your endpoint accepts the sample payload. It does not confirm that a real message has generated a Bounce event.

If you didn't receive a Bounce event:

1. Find the message in [Email Logs](https://docs.mailtrap.io/email-api-smtp/analytics/logs) and inspect its event history.
2. Check whether the recorded event is Bounce, Soft bounce, or Reject.
3. Confirm that the webhook configuration matches the message’s sending domain, stream, and event type.
4. If the expected event exists, check your endpoint’s request logs for the corresponding webhook request.

When contacting Support, include the message ID, sending time, domain, and webhook configuration. Do not include API tokens or webhook secrets.

</details>

### Static IPs for sending & webhooks

Mailtrap sends all outgoing traffic, both SMTP email delivery and webhook callbacks, from a fixed set of Mailtrap-owned IP ranges. Two IPv4 CIDR blocks cover everything: `45.158.83.0/24` and `5.181.200.0/24`.

<details>

<summary>How it works</summary>

All SMTP sending exits through proxy instances with Elastic IPs from these ranges. Webhook traffic (audit logs, transactional events, test webhooks) routes through NAT gateways pinned to the same ranges.

To whitelist, add these to your firewall's inbound rules:

```
# IPv4 CIDR blocks - covers both sending and webhooks
45.158.83.0/24
5.181.200.0/24

# Or, for webhooks only (specific IPs)
45.158.83.129
45.158.83.130

# Protocols
TCP - SMTP (port 25/587/465) for sending
TCP - HTTPS (port 443) for webhooks
```

{% hint style="info" %}
For automated firewall provisioning (Terraform, CloudFlare, AWS Security Groups), use the machine-readable endpoint: https://mailtrap.io/ip-ranges.json
{% endhint %}

</details>

<details>

<summary>When to use it</summary>

* Your webhook endpoint sits behind a firewall that blocks unknown IPs.
* Your security team requires an explicit allowlist for all inbound traffic.
* You're automating infrastructure and need static CIDRs for IaC templates.
* You're in a regulated industry (finance, healthcare, insurance) with strict network policies.

</details>

<details>

<summary>Limitations</summary>

* IPv6 ranges are AWS-provided, not Mailtrap-owned—available on request.
* Specific sending IPs may change; whitelist the full /24 range rather than individual addresses.

</details>
