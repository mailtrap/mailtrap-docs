---
description: >-
  Verify your Mailtrap sending domain in Namecheap. Add DNS records for
  DKIM/DMARC verification, pass compliance, and start sending emails.
---

# Namecheap

To start sending emails with Mailtrap, you need to own a domain (e.g., `yourcompany.com`) and then verify your ownership over it. For this, you'll need access to your domain provider account, more specifically, the DNS records management page.

In this guide, you'll learn how to add and verify a domain from Namecheap.

This guide assumes your domain uses Namecheap's nameservers (e.g., `dns1.registrar-servers.com` or `dns2.registrar-servers.com`). This applies whether you registered your domain directly with Namecheap or just pointed your DNS to Namecheap from another registrar. Not sure? Check your domain registrar's settings or look for where you manage your DNS records. If it's in the Namecheap dashboard, you're in the right place.

### Step-by-step guide

{% stepper %}
{% step %}
Go to Namecheap, locate the domain you've added to Mailtrap on the dashboard, and click **Manage**.

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/Screenshot 2026-10-30 at 11.16.24.png" alt="" width="563"><figcaption></figcaption></figure></div>
{% endstep %}

{% step %}
Navigate to the **Advanced DNS** tab.

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/Screenshot 2026-10-30 at 11.16.33.png" alt="" width="563"><figcaption></figcaption></figure></div>
{% endstep %}

{% step %}
Click **Add New Record**.

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/Screenshot 2026-10-30 at 11.16.54.png" alt="" width="563"><figcaption></figcaption></figure></div>
{% endstep %}

{% step %}
On the Domain Verification page in Mailtrap, you'll see the DNS records you need to add to Namecheap. These are Domain Verification, DKIM, DMARC, and Domain Tracking. You'll need the values under Type, Name, and Value.

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/SCR-20260915-otvs.png" alt="" width="563"><figcaption></figcaption></figure></div>

Make sure you check the type next to each record in Mailtrap and choose a relevant one in Namecheap. There are **four CNAME type records** (Domain Verification, DKIM (2), and Custom Tracking Domain) and **one TXT type record** (DMARC).

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/SCR-20260915-otvs-2.png" alt="" width="563"><figcaption></figcaption></figure></div>

{% hint style="info" %}
The SPF check for your mail is covered by the domain verification record. There is no need to add a separate SPF record on your sending domain.
{% endhint %}
{% endstep %}

{% step %}
Copy the **Name** and **Value** for each record one by one. You can do this by hovering and clicking each record.

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/SCR-20260915-ousm.png" alt="" width="563"><figcaption></figcaption></figure></div>
{% endstep %}

{% step %}
And paste the values into Namecheap. Remember that Namecheap refers to the **Name** **field** as **Host**.

<div align="left" data-with-frame="true"><img src="../.gitbook/assets/namecheap-paste-host-value.png" alt="" width="563"></div>
{% endstep %}

{% step %}
Use the **default** value for TTL.

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/Screenshot 2026-10-30 at 11.17.14.png" alt="" width="375"><figcaption></figcaption></figure></div>
{% endstep %}

{% step %}
Repeat the process of copying, pasting, and clicking **Add New Record** for each record until you've added all the Mailtrap DNS records to Namecheap. Click **Save All Changes**.

<div align="left" data-with-frame="true"><img src="../.gitbook/assets/namecheap-save-all-changes.png" alt="" width="375"></div>
{% endstep %}

{% step %}
Some records may be verified immediately, while some may take more time. Mailtrap will check the DNS records automatically every hour, but you can force a check by clicking the **Verify DNS Records** button.

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/SCR-20260915-ovzx.png" alt="" width="563"><figcaption></figcaption></figure></div>
{% endstep %}

{% step %}
If you add all the required DNS records correctly, the Status of DNS records will change from **Missing** to **Verified**, and the red dots will turn green.

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/SCR-20260915-owzi.png" alt="" width="563"><figcaption></figcaption></figure></div>
{% endstep %}
{% endstepper %}

{% hint style="info" %}
If you have additional questions, consult the official [Namecheap documentation](https://www.namecheap.com/support/knowledgebase/article.aspx/434/2237/how-do-i-set-up-host-records-for-a-domain/) or contact us at [support@mailtrap.io](mailto:support@mailtrap.io).
{% endhint %}

### Troubleshooting

#### Can’t find Host Records in Advanced DNS?

These instructions apply when your DNS is managed through **Namecheap BasicDNS**, **FreeDNS**, or **PremiumDNS**.\
\
To find Host Records, check **Domain List** → **Manage** → **Nameservers**.\
\
If your domain uses another DNS provider, add the records there. If it uses Namecheap hosting nameservers, manage the records in cPanel.\
\
Registering a domain with Namecheap does not necessarily mean its DNS records are managed in the Namecheap dashboard.

#### How to enter the correct Host value

Namecheap’s Host field contains the record name relative to the domain you are editing.\
\
For example, when editing the DNS zone for [`example.com`](http://example.com):

* `rwmt1._`[`domainkey.example.com`](http://domainkey.example.com) → enter `rwmt1._domainkey`
* `_`[`dmarc.example.com`](http://dmarc.example.com) → enter `_dmarc`

If Mailtrap already displays only the relative name, use it as shown.\
\
Copy the record’s Value exactly. Remove the domain suffix from the Host field only; do not remove it from the Value.
