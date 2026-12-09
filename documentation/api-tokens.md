---
description: Learn how to create, manage, and use API tokens for Email Sandbox.
---

# API Tokens

You need an API Token to integrate Email Sandbox via the [API](https://docs.mailtrap.io/developers/email-sandbox/send-test-emails). If you're working with the SMTP, you don't need an API Token.

#### How to add and manage tokens manually

{% include ".gitbook/includes/untitled (1).md" %}

{% stepper %}
{% step %}
Navigate to **Settings** in the menu on the left and select **API Tokens**.
{% endstep %}

{% step %}
To add a new token, click the **Add Token** button in the upper-right corner.
{% endstep %}

{% step %}
**Type the token name** into the designated field.

It’s perfectly fine to have a custom name for the API token, as it’s only for your reference, regardless of the use case.
{% endstep %}

{% step %}
**Assign permissions** by checking the boxes in the corresponding access level columns. You can also give Account Admin access to the token and get access to all Projects, Sandboxes, and users on that account.

{% hint style="info" %}
If you want to test how it works, you need to get authenticated using your API token. Mailtrap uses Bearer Authentication, so you must pass the token under the Authorization header of your email.
{% endhint %}
{% endstep %}

{% step %}
Click the **Save** button and preview the new token under the **API Tokens** main menu.
{% endstep %}
{% endstepper %}

#### Lost your API token or need to replace it?

Open **Settings** → **API Tokens**, identify the token used by your application, then update every location that uses it, including local environment variables, deployed applications, CI secrets, and background workers.\
\
After updating the credentials, test the integration.\
\
If you are troubleshooting an SMTP password, first identify whether the application uses Email Sandbox SMTP or Live Sending SMTP. Follow the credentials instructions for that product rather than assuming the Sandbox API token is the SMTP password.\
\
If a token has been exposed, make sure to [delete the token](api-tokens.md#how-to-delete-a-token).

### How to reset API Tokens from the API Tokens menu

Go to API Tokens, click the three-dot menu icon next to the token you want to reset, and click Reset API Token.

<div align="left" data-with-frame="true"><figure><img src=".gitbook/assets/SCR-20260513-rzgb.png" alt=""><figcaption></figcaption></figure></div>

Confirm your choice by clicking on the corresponding button.

<div align="left" data-with-frame="true"><figure><img src=".gitbook/assets/SCR-20260513-saqq.png" alt=""><figcaption></figcaption></figure></div>

{% hint style="warning" %}
**Important notes:**

* After clicking the Reset credentials or Reset API Token buttons, the existing token becomes invalid after 12 hours. So, you have a 12-hour window to update all apps that use the old API token. Once the old token expires, some parts of your application will not work properly unless you've updated the token. Expired tokens are deleted automatically 90 days after they expire.
* When you reset a token, the new token is created right away, and the old one keeps working for 12 hours. The token ID is added to the token name the same way it's done for automatically generated tokens, e.g., mailtrap.example token 4231.
{% endhint %}

### Setting an expiration date

By default, any new API tokens you create are set to expire after 365 days. However, when creating a new one, you can set the expiration to 1, 7, 30, 90, 180, or 365 days, or even add a custom date from the drop down menu.

<figure><img src=".gitbook/assets/image (46).png" alt=""><figcaption></figcaption></figure>

Expired tokens automatically stop working for API authentication but remain visible in the token list with their expiration date. They become eligible for automatic cleanup after 90 days.

<figure><img src=".gitbook/assets/image (1) (3).png" alt=""><figcaption></figcaption></figure>

{% hint style="info" %}
To help users rotate their tokens in time and avoid unexpected authentication failures, we’ll send proactive notifications through both email and in-app notifications. Users will be notified:

* 30 days before expiration - for tokens valid for at least 180 days
* 3 days before expiration
* when the token expires
{% endhint %}

You can also set a token to never expire, but you'll need to confirm this in an additional security prompt.

<figure><img src=".gitbook/assets/image (2) (3).png" alt=""><figcaption></figcaption></figure>

### How to delete a token

To delete a token, click the three-dot menu icon and choose the **Delete token** option.

<div align="left" data-with-frame="true"><figure><img src=".gitbook/assets/SCR-20260513-scxh-2.png" alt=""><figcaption></figcaption></figure></div>

Confirm the action by clicking the **Confirm** button.

<div align="left" data-with-frame="true"><figure><img src=".gitbook/assets/SCR-20260513-sdtw.png" alt=""><figcaption></figcaption></figure></div>

{% hint style="warning" %}
**Important:**

* When you reset a token, the token is kept valid for 12 hours. When you delete the token, the token is deleted immediately.
* Use the delete feature in case your token gets compromised (i.e., leak). This way, all of the integrations using the token (be it yours or bad actor's) will stop working immediately.
{% endhint %}
