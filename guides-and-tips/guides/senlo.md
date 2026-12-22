---
description: Send Senlo triggered and campaign emails through Mailtrap Email Live Sending.
---

# Senlo

[Senlo](https://senlo.io/) is an email automation tool for triggered emails and campaigns, with templates, contacts, and automations.

When you connect Senlo to Mailtrap, Senlo sends every email through the Mailtrap API using your sending domain. You can see each message in Mailtrap's [Email Logs](https://docs.mailtrap.io/email-live-sending/analytics/logs).

### Before you start

* **Verify your sending domain**&#x20;

If you haven't already, navigate to Domains and add your domain. The process takes \~5 minutes, and you can get step-by-step instructions, by [clicking here](https://docs.mailtrap.io/general/sending-domain).

<div align="left" data-with-frame="true"><img src="../.gitbook/assets/Pasted image 2026-12-16 06.06.45.png" alt="" height="141" width="624"></div>

* **Turn off Mailtrap open and click tracking**&#x20;

Since Senlo adds its own open-tracking pixel and tracked links to every email, you need to go to Domains, choose your sending domain, and turn open and click tracking off in the Tracking Settings tab. Read more about [tracking settings](https://docs.mailtrap.io/email-live-sending/advanced/tracking-settings-opens-and-clicks-tracking).

<div align="left" data-with-frame="true"><img src="../.gitbook/assets/Pasted image 2026-12-16 06.06.48.png" alt="" height="187" width="624"></div>

* **Create an API token**

In your Mailtrap account, go to Settings and select API Tokens. Click Add Token and enter a name, for example Senlo demo. Give the token access to your sending domain and click Save.

<div align="left" data-with-frame="true"><img src="../.gitbook/assets/Pasted image 2026-12-16 06.06.50.png" alt="" height="257" width="624"></div>

### Connect Mailtrap in Senlo

* In Senlo, go to **Providers**, click **Add Provider**, and choose **Mailtrap**.

<div align="left" data-with-frame="true"><img src="../.gitbook/assets/Pasted image 2026-12-16 06.08.32.png" alt="" height="341" width="624"></div>

* Enter a display name, paste your Mailtrap API token, and click **Create Provider**.

<div align="left" data-with-frame="true"><img src="../.gitbook/assets/Pasted image 2026-12-16 06.08.37.png" alt="" height="341" width="624"></div>

* Go to your workspace Settings and select the new provider.

<div align="left" data-with-frame="true"><img src="../.gitbook/assets/Pasted image 2026-12-16 06.08.43.png" alt=""></div>

Senlo now sends your workspace's emails through Mailtrap.

{% hint style="info" %}
If you have any questions, contact **support@mailtrap.io**.
{% endhint %}
