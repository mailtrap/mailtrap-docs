---
description: >-
  Send FluentCRM campaigns through the Mailtrap Bulk Stream using FluentSMTP,
  and add Mailtrap's unsubscribe link to the FluentCRM email footer.
cover: ../.gitbook/assets/fluentcrm-docs-cover.png
coverY: 0
---

# FluentCRM + FluentSMTP

[FluentCRM](https://wordpress.org/plugins/fluent-crm/) is an email marketing and CRM plugin for WordPress. It sends emails through WordPress's built-in mailer, so you can route them through Mailtrap with an SMTP plugin like [FluentSMTP](https://wordpress.org/plugins/fluent-smtp/).

This guide shows how to:

1. Connect FluentSMTP to Mailtrap's [**Bulk Stream**](https://app.gitbook.com/s/S3xyr7ba7aGO19rc8dSK/email-live-sending/setup/bulk-stream), which is meant for newsletters and other marketing emails.
2. Set up FluentCRM's footer to use Mailtrap's unsubscribe link.

## Before you start

You need:

* A WordPress site with FluentCRM and FluentSMTP installed and activated.
* A [verified sending domain](https://docs.mailtrap.io/general/sending-domain) in Mailtrap.
* A Mailtrap [API token](https://docs.mailtrap.io/general/api-tokens) with access to that domain.

## Step 1. Get your Bulk Stream SMTP credentials

In Mailtrap, open [**Sending Setup**](https://mailtrap.io/api-smtp/sending-setup?stream=bulk). Select your domain, choose the **Bulk** stream, and switch to **SMTP**.

<div align="left" data-with-frame="true"><img src="../.gitbook/assets/fluentcrm-mailtrap-sending-setup-bulk-smtp.png" alt="Sending Setup: Bulk stream SMTP credentials" width="563"></div>

| Setting  | Value                   |
| -------- | ----------------------- |
| Host     | `bulk.smtp.mailtrap.io` |
| Port     | `587` (recommended)     |
| Username | `api`                   |
| Password | Your API token          |

{% hint style="info" %}
**EU accounts:** use `bulk.smtp.eu.mailtrap.io` as the host.
{% endhint %}

## Step 2. Connect FluentSMTP to Mailtrap

1. In WordPress, go to **Settings → FluentSMTP** and click **Add Connection**.
2. Choose **Other SMTP**.

<div align="left" data-with-frame="true"><img src="../.gitbook/assets/fluentcrm-fluentsmtp-choose-other-smtp.png" alt="Choose Other SMTP in FluentSMTP" width="563"></div>

3. Fill in the connection:
   * **SMTP Host:** `bulk.smtp.mailtrap.io`
   * **SMTP Port:** `587`
   * **Encryption:** TLS
   * **Authentication:** On
   * **SMTP Username:** `api`
   * **SMTP Password:** your Mailtrap API token
   * **From Email:** an address on your verified sending domain, for example `news@yourdomain.com`
   * **From Name:** your brand or newsletter name

<div align="left" data-with-frame="true"><img src="../.gitbook/assets/fluentcrm-fluentsmtp-connection-settings.png" alt="FluentSMTP connection settings for Mailtrap" width="563"></div>

4. Click **Save Connection Settings**.
5. Use FluentSMTP's **Send Test Email** button to check the connection. The test email should appear in Mailtrap under **Email Logs**.

FluentCRM campaigns now go out through the Mailtrap Bulk Stream.

## Step 3. Add Mailtrap's unsubscribe link to FluentCRM's footer

Every email sent through the Mailtrap Bulk Stream needs an unsubscribe link. Mailtrap gives you a tag for it, `__unsubscribe_url__`, which you can place anywhere in your email. You can find it in Mailtrap under **Domains → your domain → Footer & Links → Template links**.

<div align="left" data-with-frame="true"><img src="../.gitbook/assets/fluentcrm-mailtrap-template-links.png" alt="Mailtrap template links" width="563"></div>

When Mailtrap finds this tag, it turns it into a working unsubscribe link. Because it's a regular HTML link, you can style it however you like. If an email has no Mailtrap unsubscribe link, Mailtrap adds a default footer with one:

<div align="left" data-with-frame="true"><img src="../.gitbook/assets/fluentcrm-mailtrap-bulk-footer.png" alt="Mailtrap Bulk stream email footer" width="563"></div>

The best place for the tag is FluentCRM's global footer, which is added to every campaign.

**1. Fill in your business details.** In FluentCRM, go to **Settings → Business Setup**. Fill in **Business Name** and **Full business address**, then click **Save**. The footer shows these, and anti-spam laws such as CAN-SPAM require them.

<div align="left" data-with-frame="true"><img src="../.gitbook/assets/fluentcrm-business-setup.png" alt="FluentCRM Business Setup" width="563"></div>

**2. Edit the footer.** Go to **Settings → Email Settings → Global Email Settings** and scroll to **Email Footer Settings**. Switch the editor to the **Text** tab.

Find FluentCRM's unsubscribe link:

```html
<a href="##crm.unsubscribe_url##">Unsubscribe</a>
```

Replace it with Mailtrap's link, and add your own styling if you like:

```html
<a href="__unsubscribe_url__" style="color:#e4572e;font-weight:bold;">Unsubscribe</a>
```

Leave the rest of the footer as is, then click **Save**.

<div align="left" data-with-frame="true"><img src="../.gitbook/assets/fluentcrm-footer-text-tab.png" alt="FluentCRM footer with the Mailtrap unsubscribe link" width="563"></div>

**3. Check the result.** Open any campaign's preview. The footer shows your business details and your styled unsubscribe link:

<div align="left" data-with-frame="true"><img src="../.gitbook/assets/fluentcrm-preview-footer.png" alt="Campaign preview with the styled unsubscribe link" width="563"></div>

When the email is sent through Mailtrap:

* The link points to Mailtrap's unsubscribe page.
* Mailtrap doesn't add its own footer.
* Mailtrap adds a one-click unsubscribe header. Inboxes like Gmail use it to show an **Unsubscribe** button next to the sender's name.

## Good to know

* **Unsubscribes are recorded in Mailtrap, not in FluentCRM.** When someone clicks the link, Mailtrap adds them to your **Unsubscribes** list and won't send them bulk emails from that domain again. FluentCRM still shows the contact as **Subscribed**.
* **Use the tag only inside a link** (`href="__unsubscribe_url__"`). Mailtrap replaces it wherever it appears, including plain text.
* **Raw HTML campaigns don't include the global footer.** If you build a campaign with FluentCRM's Raw HTML editor, add `<a href="__unsubscribe_url__">Unsubscribe</a>` to the email yourself.
* **"Manage Email Subscriptions" still works.** That link stays FluentCRM's own, so subscribers can still manage their FluentCRM list preferences.
* **Syncing contacts between FluentCRM and Mailtrap is possible, but needs a connector.** Both have APIs: FluentCRM has a REST API, and Mailtrap has a Contacts API that can create, update, and bulk-import contacts. A no-code tool like Make, or a small script, can copy contacts from FluentCRM to Mailtrap.
