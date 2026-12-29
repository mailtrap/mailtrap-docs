---
title: Automations
description: >-
  Create automated email sequences to engage your contacts with triggers,
  actions, and rules.
---

# Automations

The Automations feature allows you to create automated email sequences to engage your contacts.

Set up triggers, actions, and rules to automate your email sending.

## Use cases

Use integrations to add contacts into Mailtrap using API, SDKs, [Make.com](https://app.gitbook.com/s/gkNigAKiqQtQub1GOdjY/guides/make), [Zapier](https://app.gitbook.com/s/gkNigAKiqQtQub1GOdjY/guides/zapier), or [N8N](https://app.gitbook.com/s/gkNigAKiqQtQub1GOdjY/guides/n8n).

{% tabs %}
{% tab title="Welcome Series" %}
**Use case**: Greet new contacts, set expectations, and share first-week tips. Perfect for onboarding new subscribers and making a great first impression.

**How to set it up**:

1. Trigger: Contact created
2. Add Send email steps with Time delays
3. Optionally: Conditional split by plan or locale

<figure><img src="../.gitbook/assets/welcome.png" alt="" width="375"><figcaption></figcaption></figure>
{% endtab %}

{% tab title="Onboarding Prompts" %}
**Use case**: Nudge users when a field changes (e.g., trial started, role/plan updated). Ideal for guiding users through product adoption milestones.

**How to set it up**:

1. Trigger: Contact field updated
2. Send email with next steps
3. Add to list "Onboarding" for later messages

<figure><img src="../.gitbook/assets/onboarding (2).png" alt="" width="375"><figcaption></figcaption></figure>
{% endtab %}

{% tab title="Segment-Based Campaigns" %}
**Use case**: Deliver targeted content as people enter key lists. Great for webinar registrants, new customers, or list cleanup workflows.

**How to set it up**:

1. Trigger: Contact added to list (or removed from list)
2. Send email
3. Add/Remove from lists to manage follow-ups

<figure><img src="../.gitbook/assets/segment basd.png" alt="" width="375"><figcaption></figcaption></figure>
{% endtab %}

{% tab title="Event-Driven Follow-ups" %}
**Use case**: React to product or billing events. Excellent for purchase confirmations, payment failures, or milestone celebrations.

**How to set it up**:

1. Trigger: API event received
2. Send email
3. Optionally: Update contact field and Conditional split based on event data

<figure><img src="../.gitbook/assets/Screenshot 2026-02-04 at 12.20.41.png" alt="" width="375"><figcaption></figcaption></figure>
{% endtab %}
{% endtabs %}

## Functionality

### Available components

{% tabs %}
{% tab title="Triggers" %}
Some of the Entry points available in the automation builder include:

* **Contact created** — Starts when a new contact is added.
* **Contact field updated** — Fires when a specific field changes (e.g., email, last name, state, etc.).
* **Contact added to list** — Activates when a new user is added to your list.
* **Contact removed from list** — Triggers when a contact is removed from your list.
* **Contact custom event** — Starts when Mailtrap receives a custom API event.

{% hint style="info" %}
Each contact can only enter the same automation once every 24 hours.
{% endhint %}
{% endtab %}

{% tab title="Actions" %}
Here are the operations you can perform on your contacts in the automation builder:

* **Send email** — Deliver personalized messages to your contacts. Note that you can also attach files to the email.
* **Update Contact Field** — Modify contact properties (e.g., email, last name, state, etc.).
* **Unsubscribe Contact** — Unsubscribe a contact from receiving your marketing emails.
* **Add to List(s)** — Assign a contact to one or more lists.
* **Remove from List(s)** — Remove a contact from one or more lists.
{% endtab %}

{% tab title="Rules" %}
To control the flow and timing of your automations, you can use:

* **Time delay** — Wait a specified amount of time before moving on to the next step.
* **Conditional Split** — Branch the workflow automation based on criteria (fields and events).
{% endtab %}
{% endtabs %}

#### Attach files to an email

Each **Send email** step can have its own files, for example an e-book after someone joins a list, or a calendar invite for a webinar.

Steps:

1. Open a draft automation and click a **Send email** step. The step must have an email: enter the subject or choose a template first.
2. In the step sidebar, below **Design**, click **Attach Files**. You can also click **Attach Files** in the header of the email editor.

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/Screenshot 2026-12-29 at 15.33.20.png" alt="" width="563"><figcaption></figcaption></figure></div>

When the email has files, the **Attachments** row in the sidebar shows their number and size, for example **2 files, 842 kB**. To change the files, click the number of files or **Edit**. In the editor header, the button shows the number of files, for example **Attach Files (2)**.

{% hint style="info" %}
The limits and file checks are the same as for campaigns: up to 5 files per email, 1 MB per file; PDF, PNG, JPG, GIF, TXT, ICS.
{% endhint %}

## Triggering via API Event

"Contact custom event" trigger requires you to send an API event.

{% hint style="warning" %}
Event in the trigger settings should be equal to the event you pass via API.
{% endhint %}

Here is [description of the endpoint](https://docs.mailtrap.io/developers/promotional/contacts/contact-events).

{% tabs %}
{% tab title="Global" %}
{% code title="API Event Example" %}
```bash
curl -X POST https://mailtrap.io/api/contacts/{contact_id}/events \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "purchase_completed",
    "params": {
      "amount": 99.99,
      "product": "Premium Plan"
    }
  }'
```
{% endcode %}
{% endtab %}

{% tab title="EU" %}
{% code title="API Event Example" %}
```bash
curl -X POST https://eu.mailtrap.io/api/contacts/{contact_id}/events \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "purchase_completed",
    "params": {
      "amount": 99.99,
      "product": "Premium Plan"
    }
  }'
```
{% endcode %}
{% endtab %}
{% endtabs %}

{% hint style="info" %}
Mailtrap has two regions: Global and EU. If your account is in the EU, use the hosts listed in EU Data Residency.
{% endhint %}

## Creating your first automation

{% @arcade/embed url="https://app.arcade.software/share/Dx8ZHy2PftErqy6vL4aA" flowId="Dx8ZHy2PftErqy6vL4aA" %}

To get started, navigate to the tab in your Mailtrap account or go to [https://mailtrap.io/marketing/automations](https://mailtrap.io/marketing/automations).

{% stepper %}
{% step %}
Define the name for your automation.

Choose a descriptive name that indicates the automation's purpose.
{% endstep %}

{% step %}
Set up an entry trigger and select when the automation should start.

For this example, we'll use the "Contact created" trigger. This means the automation will start whenever a new contact is added. After selecting the trigger type, click "Save".
{% endstep %}
{% endstepper %}

## Building your automation sequence

Now that you've set up the trigger, you can start adding steps to your automation.

{% stepper %}
{% step %}
Click the "Add Step" button to add your first action.
{% endstep %}

{% step %}
Select "Send Email" as your first action.
{% endstep %}

{% step %}
Customize your email content and settings.

Add your subject line, choose a template, and personalize with merge tags.
{% endstep %}

{% step %}
Share a preview

Once the step has a design, click **Share** to get a link to the email's preview. You'll find it in the step's Design block next to **Preview**, in the **Edit Design** header, and in the step preview.&#x20;

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/Screenshot 2026-12-29 at 13.29.11 (1).png" alt="" width="563"><figcaption></figcaption></figure></div>

Or, you can find it in the **Content** section of your **Send Email** action.&#x20;

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/automation-share-button-live-sending.png" alt="" width="563"><figcaption></figcaption></figure></div>

In the **Share preview** dialog, click **Copy** and send the link to your teammates. In **Edit Design**, Mailtrap saves your changes first. Note that&#x20;

* The link never expires and always shows the latest saved version of the email.
* Only people signed in to Mailtrap with access to this account can open it.
* Only users who can edit the automation see **Share**. In the step's Design block, Share is disabled until the automation is saved.
{% endstep %}
{% endstepper %}

### Adding delays and additional steps

To create a more complex sequence, you can add time delays and further actions.

{% stepper %}
{% step %}
Insert waiting periods between actions.

Configure the delay duration (minutes, hours, days, or weeks).
{% endstep %}

{% step %}
Continue building your sequence with additional messages or actions.

Repeat the process to add more emails, list assignments, or field updates.
{% endstep %}
{% endstepper %}

## Automation activation

Once you've built your automation sequence, it's time to activate it.

{% hint style="success" %}
**Before activating**

* Test with a small group first
* Review all email content
* Verify trigger conditions
* Check time delays
{% endhint %}

### Pausing and disabling

You can pause or disable your automation at any time.

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/SCR-20261003-rste.png" alt="" width="363"><figcaption></figcaption></figure></div>

{% tabs %}
{% tab title="Pause Automation" %}
**Temporary suspension**

* No new contacts can enter automation
* Contacts currently in automation continue the flow
* Use when making minor adjustments
{% endtab %}

{% tab title="Disable Automation" %}
**Complete shutdown**

* No new contacts can enter automation
* All contacts currently in automation will complete their current step
* Then removed from the flow
* Use for major changes or discontinuation
{% endtab %}
{% endtabs %}

## Stats — Monitoring automation performance

You can track the performance of your automation by clicking on the Reports tab within the automation builder.

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/SCR-20261003-rtpe.png" alt="" width="563"><figcaption></figcaption></figure></div>

**Available metrics**:

* Open rate per email
* Click rate per email
* Number of step completions
* Delivery rate

## Best practices

* **Start simple**: Begin with basic welcome series before complex flows.
* **Test thoroughly**: Use test contacts before going live.
* **Monitor performance**: Check reports weekly for optimization opportunities.
* **Segment wisely**: Use conditional splits for personalization.
* **Time delays**: Consider time zones and optimal send times.
* **Exit strategies**: Plan how contacts leave the automation.

## Limits

* Each contact can go through the same automation once in 24 hours.
* Each account can have up to 30 Automations.
* The maximum amount of automation runs for each plan is 250,000 per month.
