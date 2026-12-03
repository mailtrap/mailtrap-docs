---
title: Campaign attachments
description: Attach files to an email marketing campaign and learn the limits that apply
---

# Overview

Attach files, such as a catalog, a price list or an event invitation, to a campaign. Every recipient gets the same files as real email attachments. Mailtrap does not replace merge tags inside the files.

{% hint style="info" %}
Attachments make each email larger. Large emails are slower to deliver and can land in spam more often. For large files, put a link to the file in the email instead.
{% endhint %}

## Limits

* Up to 5 files per campaign
* Up to 5 MB for all files together. One file can use all 5 MB.
* Empty files are not allowed.
* Allowed file types: PDF, PNG, JPG, GIF, WebP, TXT, ICS

To send a document, a spreadsheet or a presentation, save it as a PDF first.

Mailtrap checks the content of each file, not only its name:

* If the content is an allowed type but the extension is wrong, Mailtrap corrects the extension.
* If the content is not an allowed type, Mailtrap rejects the file, even when its name ends in an allowed extension.
* If a PDF has scripts, embedded files or password protection, Mailtrap rejects it. To send it, print it to a new PDF.

Mailtrap also removes quotes and control characters from file names.

## Add files to a campaign

{% stepper %}
{% step %}
#### Open the Design step

Create a campaign, or open a draft campaign, and go to the **Design** step.
{% endstep %}

{% step %}
#### Attach the files

Above the editor, click **Attach Files** and select one or more files. Each file shows its upload progress, and the line next to the button shows how much space is left.

While files upload, **Continue** and **Send Test** are not available. When a campaign has 5 files, **Attach Files** is not available. If Mailtrap rejects a file, a message says why.
{% endstep %}

{% step %}
#### Remove a file

To remove a file, click the **×** on it.
{% endstep %}
{% endstepper %}

You can add or remove files only while the campaign is a draft. To change the files of a scheduled campaign, click **Cancel Scheduling** first. After the campaign starts sending, its files cannot change.

## Test the files

* **Send Test** → **Email address** sends the test email with the files.
* **Send Test** → **Device Previews** sends to a sandbox without the files. To check the files, send a test to your own email address.

## What to know

* Links inside the files are not tracked.
* A campaign with files can take longer to start, because Mailtrap reviews it before sending.
* The campaign page shows the files in the **Design** section, and you can download them there.
* When you duplicate a campaign, the copy gets the same files. Deleting one campaign does not remove the files from the other.
* Attachments are available for campaigns only. Email templates, automations and the API do not support them.
