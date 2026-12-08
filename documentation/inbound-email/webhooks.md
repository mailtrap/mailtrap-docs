---
description: >-
  Step-by-step guide to setting up Mailtrap Inbound Email webhooks for real-time
  new-message notifications, signature verification, and delivery retries.
layout:
  width: default
  title:
    visible: true
  description:
    visible: false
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

# Webhooks

In this article, you'll learn how to configure Mailtrap webhooks to get notified about every new message you receive in your inbound email inbox.

### How it works

When a new email arrives, Mailtrap POSTs a JSON payload to your webhook URL. The payload includes an `events` array where each object contains the event (`inbound.message_received`), a unique event ID, a Unix timestamp, the inbox ID, the Mailtrap message ID, and the sender (`from`, for example `John Doe <sender@example.com>`).

Payloads are signed with HMAC-SHA256 via the `mailtrap-signature` header so you can verify they came from Mailtrap.

{% hint style="info" %}
Failed deliveries are retried every 5 minutes, for up to 35 attempts in total. The same retry schedule applies to outbound webhooks.
{% endhint %}

#### Step 1. Either [create your webhook via API](https://docs.mailtrap.io/developers/email-sending/webhooks) or go to [Mailtrap webhooks](https://mailtrap.io/webhooks), click on Create New Webhook

#### Step 2. Add your Webhook URL, select Inbound Inboxes, and select your Inbox

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/SCR-20260926-pyrm.png" alt="" width="563"><figcaption></figcaption></figure></div>

#### Step 3. Once you receive a message in your Inbound Inbox, you should see the following output from your webhook:

<figure><img src="../.gitbook/assets/webhook 2.png" alt=""><figcaption></figcaption></figure>
