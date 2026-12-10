---
title: SMTP integration
description: >-
  Integrate Mailtrap SMTP. Get SMTP credentials, choose transactional or bulk
  sending, use code samples, and start sending.
---

# SMTP integration

Learn how to integrate your application via SMTP.

### Locating your Mailtrap credentials

{% @arcade/embed url="https://app.arcade.software/share/Hson2pnGZl4GDpuz7HPz" flowId="Hson2pnGZl4GDpuz7HPz" %}

{% stepper %}
{% step %}
Go to the [**Sending Setup**](https://mailtrap.io/api-smtp/sending-setup) page under **Live Sending** and choose the domain you want to send emails from. Remember that you'll be able to start sending emails once the domain is [verified](https://docs.mailtrap.io/email-api-smtp/setup/sending-domain).
{% endstep %}

{% step %}
Select whether you want to send emails with the Transactional or [Bulk Stream](https://docs.mailtrap.io/email-api-smtp/setup/bulk-stream).

{% hint style="info" %}
**Transactional Stream** is used to send automated, non-promotional application emails triggered by a specific user action.

**Bulk Stream** is used to send a single marketing campaign to a large group of recipients in bulk.
{% endhint %}
{% endstep %}

{% step %}
Toggle the switch to **SMTP**, and you should see your Mailtrap credentials.
{% endstep %}
{% endstepper %}

### Method #1. Manual SMTP configuration

If you're using a tool like WordPress or Salesforce, you can simply copy/paste credentials such as **Host**, **Port**, **Username**, and **Password**. Here are some examples:

{% tabs %}
{% tab title="WordPress" %}
If you want to send emails from WordPress, you can use one of the many plugins (e.g., WP Mail SMTP or Post SMTP). For example, if you are using WP Mail SMTP, you can just navigate to the settings page and insert the Mailtrap credentials there.

<figure><img src="../../.gitbook/assets/wordpress smtp.png" alt="" width="375"><figcaption></figcaption></figure>
{% endtab %}

{% tab title="Salesforce" %}
To send emails from Salesforce, simply add your Mailtrap credentials to your Email Relay configuration, just like so:

<figure><img src="../../.gitbook/assets/smtp salesforce.png" alt="" width="563"><figcaption></figcaption></figure>
{% endtab %}
{% endtabs %}

### Method #2. Copy/pasting code samples

If you have a programming project, you can also copy/paste one of the pre-made code samples for various programming languages and frameworks. For instance:

* **Global**:

{% tabs %}
{% tab title="Nodemailer" %}
For Nodemailer, all you need to do is copy/paste the pre-made transporter object from Mailtrap into your main configuration file (i.e., **index.js**).

```javascript
var transport = nodemailer.createTransport({
  host: "live.smtp.mailtrap.io",
  port: 587,
  auth: {
    user: "api",
    pass: "<YOUR_API_TOKEN>"
  }
});
```
{% endtab %}

{% tab title="Laravel" %}
Similarly, for Laravel, you can just copy the code snippet from Mailtrap into your **.env** file:

```php
MAIL_MAILER=smtp
MAIL_HOST=live.smtp.mailtrap.io
MAIL_PORT=587
MAIL_USERNAME=api
MAIL_PASSWORD=<YOUR_API_TOKEN>
```
{% endtab %}
{% endtabs %}

* **EU**:

{% tabs %}
{% tab title="Global" %}
```javascript
var transport = nodemailer.createTransport({
  host: "live.smtp.eu.mailtrap.io",
  port: 587,
  auth: {
    user: "api",
    pass: "<YOUR_API_TOKEN>"
  }
});
```
{% endtab %}

{% tab title="Laravel" %}
```java
MAIL_MAILER=smtp
MAIL_HOST=live.smtp.eu.mailtrap.io
MAIL_PORT=587
MAIL_USERNAME=api
MAIL_PASSWORD=<YOUR_API_TOKEN>
```
{% endtab %}
{% endtabs %}

{% hint style="info" %}
Mailtrap has two regions: Global and EU. If your account is in the EU, use the hosts listed in EU Data Residency.
{% endhint %}

### Verifying your configuration

Once you add Mailtrap SMTP to your project, try sending an email from the tool of your choice or the project you're working on. If you did everything correctly, you should find the sent email in the inbox of the email address you indicated in the script. The email will also appear in the [Mailtrap Email Logs](https://docs.mailtrap.io/email-api-smtp/analytics/logs).

<div align="left" data-with-frame="true"><figure><img src="../../.gitbook/assets/SCR-20260915-sxcd.png" alt="" width="563"><figcaption></figcaption></figure></div>

Remember that each domain has different API tokens (or SMTP passwords). You can create additional API tokens by going to **Settings** → **API Tokens** and clicking **Add Token**.

<a href="../../api-tokens.md" class="button primary" data-icon="magnifying-glass">Learn more about API Tokens</a>

<div align="left" data-with-frame="true"><figure><img src="../../.gitbook/assets/SCR-20260915-syjq.png" alt="" width="563"><figcaption></figcaption></figure></div>

{% hint style="info" %}
If you need any help with SMTP integration, please contact our support team at [support@mailtrap.io](mailto:support@mailtrap.io).
{% endhint %}
