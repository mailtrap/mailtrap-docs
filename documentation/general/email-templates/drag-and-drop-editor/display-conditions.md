---
description: >-
  Show a row or a block only to the contacts who match your rules, in campaigns,
  automations and templates.
---

# Display conditions

When creating templates, campaigns, and automation emails, you can use Display conditions to show a row or a block only to the contacts who match your rules.

This way, you can send one email that can then serve several groups:&#x20;

* **Greeting fallback**: A greeting like "Hi \{{first\_name\}}" for contacts with a first name, and "Hi there" for the rest
* **Personal offer**: A coupon row for contacts who have a coupon
* **Upsell**: An upgrade banner for contacts on a free plan
* **Missing data**: A "Tell us your birthday" block for contacts whose Birthday is empty
* **Onboarding**: An onboarding tip for contacts who signed up in the last 7 days

Contacts who don't match get the same email without that row or block.

{% hint style="info" %}
Display conditions are part of the Drag & Drop Editor. In the HTML Editor, write the logic yourself with `{{#if}}` and `{{#unless}}`. For more info, see our [Handlebars guide](https://docs.mailtrap.io/general/email-templates/handlebars).
{% endhint %}

### How to add a display condition

* Select the row or block. At the top of its settings, under **Display Condition**, click Add **Display Condition**.

<div align="left" data-with-frame="true"><img src="../../../.gitbook/assets/Pasted image 2026-12-28 08.57.18.png" alt="" height="290" width="463"></div>

* In the **Display condition** window, open **Choose a condition** and pick a field.
* Pick a rule, like **Is** or **Contains**, and enter a value. To add another rule, click **Add rule**.&#x20;

<div align="left" data-with-frame="true"><img src="../../../.gitbook/assets/Pasted image 2026-12-28 08.57.21.png" alt="" height="391" width="624"></div>

{% hint style="info" %}
A contact gets the row or block only if they match every rule.
{% endhint %}

* Click **Apply**, then save the email. Under **Display Condition**, the row or block now shows a summary.

<div align="left" data-with-frame="true"><img src="../../../.gitbook/assets/Pasted image 2026-12-28 08.57.24.png" alt="" height="326" width="521"></div>

### How to test a condition

* **If you're using the drag-and-drop editor**, use Send Test to check which rows and blocks a contact gets. Just make sure to enter real values for every field your rules check.

<div align="left" data-with-frame="true"><img src="../../../.gitbook/assets/Pasted image 2026-12-28 08.57.26.png" alt="" height="246" width="450"></div>

* **If you're testing templates sent through the API**, pass every variable your rules check in `template_variables`. A variable you leave out counts as missing, and so does one passed as a list or an object.

{% hint style="info" %}
Numbers can come as JSON numbers or as text. You can pass dates as `YYYY-MM-DD`, or as a time with seconds and a zone, like `2026-12-08T10:00:00Z` or `2026-12-08T10:00:00+02:00`. Only the date counts and other formats can't be read.
{% endhint %}

### Fields

Each rule has a field, and each field list has two groups: **Contact fields** and **custom variables**.

<div align="left" data-with-frame="true"><img src="../../../.gitbook/assets/Pasted image 2026-12-28 08.57.32.png" alt="" height="267" width="391"></div>

#### Contact fields

**Contact fields** are essentially your [Custom Fields](https://mailtrap.io/marketing/contacts/fields), which you can find and manage under **Email Marketing** → **Contacts** → **Custom Fields**.&#x20;

<div align="left" data-with-frame="true"><img src="../../../.gitbook/assets/Pasted image 2026-12-28 08.57.35.png" alt="" height="156" width="624"></div>

#### Custom variables

Custom variables are variables that the email already uses that aren't in your Custom fields, like `{{order_id}}`.&#x20;

To build a rule on a custom variable, type it in the email first, like `{{order_id}}` in a **Paragraph** block, then open the condition.&#x20;

<div align="left" data-with-frame="true"><img src="../../../.gitbook/assets/Pasted image 2026-12-28 08.57.38.png" alt="" height="257" width="624"></div>

{% hint style="info" %}
* The rules depend on the field's type, and custom variables are compared as text.
* Case doesn't matter for **Contains**, **Does Not Contain**, **Starts With**, **Ends With** rules.
{% endhint %}

Mailtrap checks the rules for each contact when it sends the email. But if a contact has no value for the field, rules that look for a value, like **Is**, **Contains** or **Greater Than**, hide the content.&#x20;

Rules that look for its absence, like **Is Not**, **Does Not Contain** or **Is Empty**, show it. For example, with **Plan Is** "Pro", a contact without a plan doesn't get the row. With Plan Is Not "Pro", they do.

### Troubleshooting

<details>

<summary><strong>A variable isn't under</strong> <strong>Custom variables</strong></summary>

The email doesn't use it yet, its name has characters other than letters, digits and `_`, or the email has a merge tag error.

</details>

<details>

<summary><strong>A contact who should match doesn't get the content</strong></summary>

Their value is missing, its case differs for **Is**, or your API call didn't pass the variable.

</details>

<details>

<summary><strong>Change opens the window with one empty rule, though the summary still lists your rules</strong></summary>

A contact field the condition uses was deleted, or its merge tag changed. The window then can't read any of the rules.

</details>
