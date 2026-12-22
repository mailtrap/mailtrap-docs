---
title: Email attachments
description: Attach files to campaigns and automation emails, and learn the limits that apply
---

# Overview

Attach files, such as a catalog, a price list or an event invitation, to a campaign or to an automation email. Every recipient gets the same files as real email attachments. Mailtrap does not replace merge tags inside the files.

{% hint style="info" %}
Attachments make each email larger. Large emails are slower to deliver and can land in spam more often. For large files, put a link to the file in the email instead.
{% endhint %}

## Limits

* Up to 5 files per email. A campaign has one email. Each **Send email** step of an automation has its own email.
* Up to 1 MB per file
* No empty files
* Allowed file types: PDF, PNG, JPG, GIF, TXT, ICS

To send a document, a spreadsheet or a presentation, save it as a PDF first.

Mailtrap checks the content of each file, not only its name:

* If the file name ends in an allowed extension that does not match the content, Mailtrap corrects the extension. For example, a PNG file named `photo.jpg` becomes `photo.png`.
* If the file has a different extension or no extension, Mailtrap rejects it. A text file must have the `.txt` extension.
* If the content is not an allowed type, Mailtrap rejects the file, even when its name ends in an allowed extension.
* If a PDF has scripts, embedded files, form actions or password protection, Mailtrap rejects it. To send it, print it to a new PDF.

Mailtrap removes double quotes and control characters from file names. It replaces characters such as `: ; ? * % $ | < >` with a dash. For example, `Q4 plan: 50% off.pdf` becomes `Q4 plan- 50- off.pdf`.

## Add files to a campaign

{% stepper %}
{% step %}
#### Open the Design step

Create a campaign, or open a draft campaign, and go to the **Design** step.
{% endstep %}

{% step %}
#### Open the Attachments window

Below the editor, click **Attach Files**. When the campaign has files, the button shows their number, for example **Attach Files (2)**.
{% endstep %}

{% step %}
#### Add the files

Click **Browse files**, or drag files to the window. You can add more than one file at a time.

If Mailtrap rejects a file, a message below the drop area says why. When the campaign has 5 files, you cannot add more. If you add more files than there is space for, Mailtrap attaches only the first files that fit.

To remove a file, click the **×** next to it.
{% endstep %}

{% step %}
#### Close the window

Click **Done**.
{% endstep %}
{% endstepper %}

You can add or remove files only while the campaign is a draft. To change the files of a scheduled campaign, click **Cancel Scheduling** first. For more information, see [Campaign scheduling](../campaign-management/scheduling.md). After the campaign starts sending, its files cannot change.

## Add files to an automation email

Each **Send email** step has its own files.

{% stepper %}
{% step %}
#### Open the Send email step

Open a draft automation and click a **Send email** step. Set the sender and save the subject first.
{% endstep %}

{% step %}
#### Open the Attachments window

In the step sidebar, below **Design**, click **Attach Files**. When the email has files, the **Attachments** row shows their number and size, for example **2 files, 842 kB**. To change the files, click the number of files or **Edit**.

You can also click **Attach Files** in the header of the email editor. When the email has files, the button shows their number, for example **Attach Files (2)**.
{% endstep %}

{% step %}
#### Add the files

Click **Browse files**, or drag files to the window. The limits are the same as for campaigns.

To remove a file, click the **×** next to it.
{% endstep %}

{% step %}
#### Close the window

Click **Done**.
{% endstep %}
{% endstepper %}

### When you can change the files

* **Draft:** add and remove files.
* **Active or paused:** the automation is read-only. Click **Disable & Edit** in the banner to move it back to draft, then change the files.
* **Disabled or rejected:** when you change the files, the automation moves back to draft.
* **Under review:** you cannot change the files.

When the automation moves back to draft, it stops sending until you activate it again. Contacts whose next step is due while the automation is stopped leave the flow.

### Review on activation

When you activate an automation that has files, Mailtrap reviews it before it starts sending. Until the review ends, the automation shows **Under review**. This happens each time you activate the automation from draft or after you disable it. When you resume a paused automation, Mailtrap does not review it again.

## Test the files

In a draft campaign, **Send Test** is on the **Design** step and at the top of the campaign page. In an automation, it is in the **Design** block of the step sidebar and in the header of the email editor.

* **Send Test** → **Email address** sends the test email with the files.
* **Send Test** → **Device Previews** sends the test email to Email Sandbox without the files. For more information, see [Device Previews](../../email-sandbox/testing/device-previews.md). To check the files, send a test email to your own address.

## What to know

* Links inside the files are not tracked.
* In Email Marketing, attachments are available for campaigns and [automation](../automations.md) emails. Saved [email templates](../email-templates.md) do not keep files. You cannot add or remove files through the campaigns API. If you start or schedule a campaign through the API, it sends the files that you added in the app. To attach files through an API, use the [Email Live Sending API](../../email-live-sending/setup/api-integration.md).

### Campaigns

* A campaign with files can take longer to start, because Mailtrap reviews it before sending.
* The campaign page shows the number of files and their size in the **Attachments** section. On a draft, click **Edit** there to change the files. After the campaign is scheduled or sent, click the number of files to see and download them.
* When you duplicate a campaign, the copy gets the same files. Deleting one campaign does not remove the files from the other.

### Automations

* When you duplicate an automation, the copy gets the same files. Deleting one automation does not remove the files from the other.
