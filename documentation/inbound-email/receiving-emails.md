---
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

# Receiving emails

In this article, you'll learn how to create an inbound inbox and start receiving emails.

{% hint style="info" %}
Mailtrap has two regions: Global and EU. If your account is in the EU, use the hosts listed in EU Data Residency.
{% endhint %}

#### Step 1. Create a folder via the API

First, you need to create a folder for categorizing and storing your inboxes. To **create a folder**, use the following command:

{% tabs %}
{% tab title="Global" %}
```bash
curl -X POST https://mailtrap.io/api/inbound/folders \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{ "name": "Support" }'
```
{% endtab %}

{% tab title="EU" %}
{% code expandable="true" %}
```bash
curl -X POST https://eu.mailtrap.io/api/inbound/folders \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{ "name": "Support" }'
```
{% endcode %}
{% endtab %}
{% endtabs %}

**Note**: Make sure to replace `YOUR_API_KEY` with your actual [Mailtrap API token](https://docs.mailtrap.io/api-tokens). You also need account-level token to `create` an inbound inbox.

The command should give you the following output: `{"id":10,"name":"Support"}%`

#### Step 2. Create an inbox via the API

Insert your folder ID, enter the desired inbox name, and create an inbox with the following command:

{% tabs %}
{% tab title="Global" %}
```bash
curl -X POST https://mailtrap.io/api/inbound/folders/{folder_id}/inboxes \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{ "name": "Support tickets" }'
```
{% endtab %}

{% tab title="EU" %}
{% code expandable="true" %}
```bash
curl -X POST https://eu.mailtrap.io/api/inbound/folders/{folder_id}/inboxes \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{ "name": "Support tickets" }'
```
{% endcode %}
{% endtab %}
{% endtabs %}

The terminal should send you a following message: `{"id":15,"name":"Support tickets","address":"support-tickets-62fedace@inbound-mailtrap.io","domain_id":894}`

Your inbound inbox in this case would be: **support-tickets-62fedace@inbound-mailtrap.io** (Global) or **support-tickets-62fedace@inbound-mailtrap.eu** (EU) and you could start sending emails to this address.

{% hint style="info" %}
If you want your email address to be under your **custom sending domain**, please see [this section](https://docs.mailtrap.io/inbound-email/receiving-emails#creating-a-custom-domain-catch-all-inbox).
{% endhint %}

#### Step 3. List messages from your inbound inbox

Mailtrap returns a fully parsed email object, including envelope fields (sender, recipients, subjects), metadata (Message-ID, references) and raw headers, all in a single JSON.

To **list messages** from your inbound inbox, use the following command:

{% tabs %}
{% tab title="Global" %}
```bash
curl -X GET 'https://mailtrap.io/api/inbound/inboxes/{inbox_id}/messages' \
  -H 'Authorization: Bearer YOUR_API_KEY'
```
{% endtab %}

{% tab title="EU" %}
{% code expandable="true" %}
```bash
curl -X GET 'https://eu.mailtrap.io/api/inbound/inboxes/{inbox_id}/messages' \
  -H 'Authorization: Bearer YOUR_API_KEY'
```
{% endcode %}
{% endtab %}
{% endtabs %}

**Note**: Make sure to replace `{inbox_id}` with your actual inbox ID (i.e., 15).

You should get the following output:

{% tabs %}
{% tab title="Global" %}
```json
{"data":[{"id":"1866872391602282496","inbox_id":15,"from":"Ivan Djuric <demo.eth@gmail.com>","to":["support-tickets-62fedace@inbound-mailtrap.io"],"cc":[],"bcc":[],"reply_to":null,"subject":"Hello from the other side","headers":{"mime-version":"1.0 (Mac OS X Mail 16.0 (3864.600.51.1.1))","return-path":"demo.eth@gmail.com"},"size":3665,"html_size":null,"text_size":24,"received_at":"2026-06-02T08:17:31.878Z","rfc_message_id":"2C613DD4-6E5E-429C-B430-60325BA31E25@gmail.com","in_reply_to":null,"references":[],"thread_id":"1866872391602282497","attachments":[],"forwards":[]}],"total_count":1,"last_id":null}
```
{% endtab %}

{% tab title="EU" %}
{% code expandable="true" %}
```json
{"data":[{"id":"1866872391602282496","inbox_id":15,"from":"Ivan Djuric <demo.eth@gmail.com>","to":["support-tickets-62fedace@inbound-mailtrap.eu"],"cc":[],"bcc":[],"reply_to":null,"subject":"Hello from the other side","headers":{"mime-version":"1.0 (Mac OS X Mail 16.0 (3864.600.51.1.1))","return-path":"demo.eth@gmail.com"},"size":3665,"html_size":null,"text_size":24,"received_at":"2026-06-02T08:17:31.878Z","rfc_message_id":"2C613DD4-6E5E-429C-B430-60325BA31E25@gmail.com","in_reply_to":null,"references":[],"thread_id":"1866872391602282497","attachments":[],"forwards":[]}],"total_count":1,"last_id":null}
```
{% endcode %}
{% endtab %}
{% endtabs %}

You can use the message ID, the `id` field, to **get a message**:

{% tabs %}
{% tab title="Global" %}
```bash
curl -X GET https://mailtrap.io/api/inbound/inboxes/{inbox_id}/messages/{id} \
  -H 'Authorization: Bearer YOUR_API_KEY'
```
{% endtab %}

{% tab title="EU" %}
{% code expandable="true" %}
```bash
curl -X GET https://eu.mailtrap.io/api/inbound/inboxes/{inbox_id}/messages/{id} \
  -H 'Authorization: Bearer YOUR_API_KEY'
```
{% endcode %}
{% endtab %}
{% endtabs %}

Or, **delete a message** if you wish:

{% tabs %}
{% tab title="Global" %}
```bash
curl -X DELETE https://mailtrap.io/api/inbound/inboxes/{inbox_id}/messages/{id} \
  -H 'Authorization: Bearer YOUR_API_KEY'
```
{% endtab %}

{% tab title="EU" %}
{% code expandable="true" %}
```bash
curl -X DELETE https://eu.mailtrap.io/api/inbound/inboxes/{inbox_id}/messages/{id} \
  -H 'Authorization: Bearer YOUR_API_KEY'
```
{% endcode %}
{% endtab %}
{% endtabs %}

### Creating a custom domain (catch-all) inbox

By default, Mailtrap-generated inboxes use an address under the `@inbound-mailtrap.io` global domain or `@inbound-mailtrap.eu`  EU domain. If you prefer to use your own sending domain for your inbox address, you can create a catch-all inbox under that domain.

{% stepper %}
{% step %}
**First, configure your sending domain to receive inbound emails**

1. Go to the [**Domains**](https://mailtrap.io/domains) page and select the sending domain you want to use for your inbox.
2. Open the **Domain Verification** tab.
3.  Under **Add DNS records to your domain provider**, enable **Inbound domain receiving:**<br>

    <div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/SCR-20260926-putc-3.png" alt="" width="563"><figcaption></figcaption></figure></div>
4. Add the provided **MX record** to your domain's DNS settings.
{% endstep %}

{% step %}
**Next, create an inbox using your own domain**

Once the MX record has been added, you will need the following:

1. Your **domain ID** (You can get this by using the [List Domains API](https://docs.mailtrap.io/developers/email-sending/domains#get-api-domains) endpoint.)
2. Your **folder ID** (You can get this by using the [List Folders API](https://docs.mailtrap.io/developers/inbound/folders#get-api-inbound-folders) endpoint.)
3. Your **API key**

Once you have all of the above, you are now ready to create an inbox:

Insert your folder ID, enter the desired inbox name, and create an inbox with the following command:

{% tabs %}
{% tab title="Global" %}
```bash
curl -X POST https://mailtrap.io/api/inbound/folders/{folder_id}/inboxes \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{ "name": "Support tickets", "domain_id": domain_id }'
```
{% endtab %}

{% tab title="EU" %}
{% code expandable="true" %}
```bash
curl -X POST https://eu.mailtrap.io/api/inbound/folders/{folder_id}/inboxes \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{ "name": "Support tickets", "domain_id": domain_id }'
```
{% endcode %}
{% endtab %}
{% endtabs %}

The terminal should send you something like this message: `{"id": 2, "name": "Support tickets", "address": "*@your-domain.com", "domain_id": 894 }`

In this case, your inbound inbox can use **any username under `@your-domain.com`** (example: `user@your-domain.com`, `support@your-domain.com`), and you can start sending emails to that address.

{% hint style="info" %}
Currently, custom domain inboxes catch all emails sent to any username under the custom domain. In the future, we plan to support custom rules and forwarding based on the username.
{% endhint %}
{% endstep %}
{% endstepper %}
