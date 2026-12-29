---
title: Email Marketing
description: Learn how to set up and send email marketing campaigns with Mailtrap
---

# Email Marketing

Make sure you've added and [verified a domain](../sending-domain/), or you won't be able to send a campaign.

### How to set up and send a campaign

{% @arcade/embed url="https://app.arcade.software/share/K6tN0H7X2QFnrfLcQeTq" flowId="K6tN0H7X2QFnrfLcQeTq" %}

{% stepper %}
{% step %}
Go to **Email Marketing** and click **Create New Campaign**.
{% endstep %}

{% step %}
Choose a domain from the **Select domain** dropdown, then set the **Campaign name**, **Subject**, and **From** email address. Optionally, set the From name, Reply-To name, and Reply-To email. If you have only one domain, no need to choose anything, it's selected for you by default. Click **Continue**.
{% endstep %}

{% step %}
You'll be taken to the Design step, where you can choose between Drag & Drop and HTML editors. If you have templates stored, you'll see them here. You can use them in your campaigns.
{% endstep %}

{% step %}
Attach files (optional)

To send files with the campaign, such as a catalog, a price list or an event invitation, click **Attach Files** below the editor. In the **Attachments** window, click **Browse files** or drag files to the window, then click **Done**.&#x20;

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/Screenshot 2026-12-29 at 15.24.51.png" alt="" width="563"><figcaption></figcaption></figure></div>

When the campaign has files, the button shows their number, for example **Attach Files (2)**. To remove a file, open the window again and click the **×** next to it.

{% hint style="info" %}
Up to 5 files per campaign, up to 1 MB per file.

Allowed file types: PDF, PNG, JPG, GIF, TXT, ICS.
{% endhint %}
{% endstep %}

{% step %}
Create your campaign design, click **Save**, and then **Continue**.

{% hint style="info" %}
Instead of continuing to the next step, you can click **Send Test** to send a test to one email address to check the design in your email client, click **Share** to get a preview link for your teammates, or click **Finish Later** to return to the campaign **Details**, where you can change any of the parameters you set in previous steps.

If the campaign has files, **Send Test** → **Email address** sends the test with the files. **Device Previews** sends the test to Email Sandbox without the files, so to check the files, send a test to your own address.
{% endhint %}
{% endstep %}

{% step %}
Share a preview of your campaign

Click **Share** next to **Send Test**, or in the campaign preview.&#x20;

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/Screenshot 2026-12-29 at 12.59.02.png" alt="" width="563"><figcaption></figcaption></figure></div>

In the **Share preview** dialog, click **Copy** and send the link to your teammates.&#x20;

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/Screenshot 2026-12-29 at 12.59.08.png" alt="" width="563"><figcaption></figcaption></figure></div>

Mailtrap saves your design first, so the link shows what you see. Note that:

* The link never expires and always shows the latest saved version of your email.
* Only people signed in to Mailtrap with access to this account can open it.
* Only users who can edit the campaign see **Share**.
{% endstep %}

{% step %}
If you've already imported your contacts, select your audience by including or excluding specific lists. Then, click **Confirm Audience**.

{% hint style="success" %}
With **Including** and **Excluding** features, you can easily send campaigns to specific audience groups only.
{% endhint %}

{% hint style="warning" %}
If you didn't upload your contacts before creating a campaign, you'll be prompted to import contacts at this stage. Simply click **Import Contacts** and follow the steps ([refer to this section](https://github.com/mailtrap/mailtrap-docs/blob/main/documentation/email-marketing/contacts.md#how-to-upload-contacts-nag8y) in our Contacts guide for more details). **Important**: you should create Fields beforehand to be able to assign variables to the fields (map fields) when importing contacts.
{% endhint %}
{% endstep %}

{% step %}
Choose whether to send all emails **at once** or send them **gradually (throttling)** by setting how many emails are sent per hour. For more details, refer to the [email throttling guide.](https://docs.mailtrap.io/email-marketing/campaigns/email-throttling)
{% endstep %}

{% step %}
At this point, you can click **Send Test** to send a test email to one email address, choose **Send now** to send the campaign immediately, or select **Schedule campaign** to send it at a specific date and time.

{% hint style="info" %}
To schedule the campaign, click **Schedule Campaign**, select the date, and choose the time. Then, confirm the action by clicking **Schedule Sending**.
{% endhint %}
{% endstep %}
{% endstepper %}

### What's next?

Once your campaign has been sent, you can check the campaign deliverability data and stats. Here's how to do it:

{% stepper %}
{% step %}
Click **Email Marketing** in the left navigation panel, and you'll have a quick preview of all the campaign data. If we're still collecting the data, you'll be notified accordingly.

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/marketing-campaign-list-view.png" alt="Campaign sent confirmation messages" width="563"><figcaption></figcaption></figure></div>
{% endstep %}

{% step %}
If you want more details for a particular campaign, click the campaign name, then select the **Reports** tab, where you'll see the full [Statistics report](../email-marketing/analytics-and-reports/statistics.md).
{% endstep %}

{% step %}
<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/SCR-20260912-selw-3.png" alt="" width="563"><figcaption></figcaption></figure></div>
{% endstep %}
{% endstepper %}
