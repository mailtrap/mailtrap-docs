---
title: Suppressions list
description: >-
  Manage Mailtrap suppression lists. View, add, remove, or import suppressed
  emails from hard bounces, unsubscribes, and spam complaints via CSV or
  manually.
---

# Suppressions

When hard bounce, unsubscribe, and spam complaints events occur, Mailtrap adds the email address to a suppression list. The suppression list contains all the addresses you cannot send emails to.

You'll find all the addresses on suppression lists in the **Suppressions** menu to the left.

<div align="left" data-with-frame="true"><img src="../../.gitbook/assets/SCR-20260924-tmke.png" alt="" width="563"></div>

The menu contains the data for all your domains. If an email address was suppressed for more than one domain, it appears multiple times on the list.

You can export the whole Suppressions list.

<div align="left" data-with-frame="true"><img src="../../.gitbook/assets/SCR-20260924-tmke-2.png" alt="" width="563"></div>

#### Why was my email rejected with “Recipient in suppression list”?

Search for the recipient under Suppressions. Check the suppression reason and the applicable domain and sending stream.

For example, “Reason 4.2.2 mailbox full” means the address has a hard-bounce suppression. So, make sure to investigate the original delivery failure before attempting to send again.

<figure><img src="../../.gitbook/assets/Screenshot 2026-12-03 at 12.04.16.png" alt=""><figcaption></figcaption></figure>

#### How do I remove a hard bounce or unsubscribe from suppressions?

Mailtrap calls this action **Reactivate**.

* Navigate to **Unsubscribes** -> **Suppressions**.

{% hint style="info" %}
Can’t see **Reactivate**? Ask your Account Owner or Account Admin to review your permissions.
{% endhint %}

* Search for the recipient’s email address.
* Check the suppression reason and domain.
* If the suppression was a mistake and sending is appropriate, click Reactivate beside the relevant entry.

<div align="left" data-with-frame="true"><img src="../../.gitbook/assets/SCR-20260924-tmke-3.png" alt="" width="563"></div>

Do not reactivate an unsubscribe or spam complaint simply to resume campaigns. Confirm that the recipient wants to receive your emails again.

### Suppression list filters

You can filter the suppression list for:

* Specific email address
* Sending domain
* Type of suppression
* Reason for suppression

<div align="left" data-with-frame="true"><img src="../../.gitbook/assets/SCR-20260924-tqoe.png" alt="" width="563"></div>

### How to add recipients to the suppression list

Mailtrap allows you to add recipients manually or by uploading a CSV file.

#### Manual method

Select **Insert manually**. Then, under **Add to stream**, choose Bulk, Transactional, or Any. Under **Add to domain**, choose all or one of your domains.

<div align="left" data-with-frame="true"><img src="../../.gitbook/assets/SCR-20260924-tsfk-2.png" alt="" width="563"></div>

After you select the domain and stream, type or copy-paste the email addresses you want to suppress into the designated box. Then, click the **Add To Suppressions** button to complete the action.

<div align="left" data-with-frame="true"><img src="../../.gitbook/assets/SCR-20260924-ttov.png" alt="" width="563"></div>

You can add only one email address per line and up to 1,000 emails per selected domain.

Note that there's also the **Import Suppressions** button at the top right of the screen in the Suppressions main dashboard. It allows you to access the **Add recipients to suppression list** menu quickly.

<div align="left" data-with-frame="true"><img src="../../.gitbook/assets/SCR-20260924-tuoo.png" alt="" width="563"></div>

#### Upload CSV

Before you upload CSV to Mailtrap, you first need to export the document from your current sending provider. See how to do it with SendGrid, Postmark, and Mailgun.

### Exporting suppressions

#### Sendgrid

Navigate to Suppression Management - this is where you’ll find the list of all your Unsubscribe Groups. You’ll see the default groups and the ones you created.

To export the CSV file, you need to click the Settings button (the gear icon) next to each group, then choose **Export**.

#### Mailgun

Mailgun keeps three suppression lists (complaints, bounces, and unsubscribes) for each of your sending domains. There's no global, account-level suppression list, so you need to export separate lists for each domain you transfer to Mailtrap.

To get the list in CSV format, make sure you choose the correct domain and use the Mailgun dashboard to export the lists.

#### Postmark

There’s an Export button in the Postmark dashboard. This allows you to export up to 500 records in a JSON file. For more records, you need to use Postmark’s Messages API.

Many online services offer services for converting JSON to CSV. [Postmark’s help page](https://postmarkapp.com/support/article/881-can-i-export-a-list-of-all-bounces) provides more information.

### Importing to Mailtrap

Select **Upload CSV**, then choose the stream and the domain.

<div align="left"><figure><img src="../../.gitbook/assets/SCR-20260924-tvqr.png" alt="" width="563"><figcaption></figcaption></figure></div>

Click **Browse file** to select the CSV file from your computer or drag and drop it into the **Select file** box.

To complete the action, click **Add To Suppressions** and you’re done. If you wish, you can also download our CSV template by clicking on the corresponding option.

**Hint:** You can suppress sending of transactional and marketing emails separately or do both at once by selecting 'Any'. For example, if a user X unsubscribes from marketing emails and they're now on the suppression list, this doesn't stop you from sending them transactional emails. However, if they unsubscribe from those too, they won't receive any emails.
