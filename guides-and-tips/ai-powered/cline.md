---
description: >-
  Learn how to integrate Mailtrap with Cline using the Mailtrap MCP server to
  send emails directly from your editor with simple AI prompts.
cover: ../.gitbook/assets/cline-cover.png
coverY: 0
---

# Cline

[Cline](https://cline.bot/) is an open-source AI coding agent that works in your IDE and terminal, and lets you plan, write, and debug code across your project with natural-language prompts.

In this guide, you’ll learn how to integrate it with the Mailtrap MCP, which allows you to, amongst other things, perform the following actions:

* [Connect Mailtrap to your project](cline.md#connect-mailtrap-to-your-project)
* [Perform Sandbox operations](cline.md#sandbox-operations)
* [Validate email templates](cline.md#template-validation)
* [Forward email templates to your teammates](cline.md#sending-emails-to-your-teammate)

**Note**: Mailtrap offers a free, 4000 email/month Email Live Sending plan.

#### Prerequisites

Before you start, make sure to:

* Set up your [sending domain](https://docs.mailtrap.io/general/sending-domain) (this takes approximately 5 minutes).
* Install [Node.js](https://nodejs.org/en) 22 or later since [Mailtrap MCP](https://www.npmjs.com/package/mcp-mailtrap) is implemented as a Node.js command line utility.
* Install [Cline](https://cline.bot/).

### How to add Mailtrap MCP server to Cline

To add Mailtrap MCP to Cline, follow these steps:

* Open Cline, go to **Customize** → **Installed**, and click **Add MCP Server**.

<figure><img src="../.gitbook/assets/cline-add-mcp-server.png" alt=""><figcaption></figcaption></figure>

* Then, enter the following:
  * `mailtrap` as the **Server name** and select **Local** as the **Server type**.
  * `npx` in the **Command** field and `-y, mcp-mailtrap` in the **Args** field.
  * `MAILTRAP_API_TOKEN` – Required for all functionality, used to authenticate API requests.
  * `DEFAULT_FROM_EMAIL` – The default sender address for your emails. Make sure the email’s domain matches your own domain from the **Sending Domains** tab in Mailtrap.
  * `MAILTRAP_ACCOUNT_ID` – Required for templates, stats, email logs, Sandbox, and domain management.
    * You can find the account ID under **Settings** → **Account Settings**.
  * `MAILTRAP_SANDBOX_ID` – If you need sandbox email functionality, you can find this ID in your Sandbox.

<figure><img src="../.gitbook/assets/cline-mcp-server-details.png" alt=""><figcaption></figcaption></figure>

{% hint style="info" %}
Cline saves the server to `~/.cline/data/settings/cline_mcp_settings.json`. You can also edit that file directly and add the following code snippet:

```json
{
  "mcpServers": {
    "mailtrap": {
      "command": "npx",
      "args": ["-y", "mcp-mailtrap"],
      "env": {
        "MAILTRAP_API_TOKEN": "your_mailtrap_api_token",
        "DEFAULT_FROM_EMAIL": "your_sender@example.com",
        "MAILTRAP_ACCOUNT_ID": "your_account_id",
        "MAILTRAP_SANDBOX_ID": "your_sandbox_id"
      },
      "disabled": false
    }
  }
}
```
{% endhint %}

To test the integration, you can ask Cline a question like this:

> What Mailtrap tools do you have access to?

If everything is configured correctly, you should get the following response:

<figure><img src="../.gitbook/assets/cline-mailtrap-tools.png" alt=""><figcaption></figcaption></figure>

### Cline + Mailtrap MCP server use cases

#### Connect Mailtrap to your project

You can prompt Cline to integrate Mailtrap into your project with a prompt like this one:

> Integrate Mailtrap into my project, so that it can send emails through the Mailtrap email API. Additionally, safely store the Mailtrap credentials from the MCP configuration into an .env file

Cline will then integrate the email API into your code and store your credentials in a **.env** file, asking you to approve each change before it’s applied. Then, you can proceed to test the configuration by sending a test email and checking it in your inbox and in the Mailtrap Email Logs.

<figure><img src="../.gitbook/assets/cline-test-email-inbox.png" alt=""><figcaption></figcaption></figure>

And here is the same email in the [Mailtrap Email Logs](https://docs.mailtrap.io/email-live-sending/analytics/logs):

<figure><img src="../.gitbook/assets/cline-test-email-logs.png" alt=""><figcaption></figcaption></figure>

#### Sandbox operations

While you’re reviewing your email-sending code in Cline and working in a staging environment using [Sandbox](https://mailtrap.io/email-sandbox/), you might want to trigger the logic to see if it works correctly, verify the behavior, test emails, etc.

You can do all of this from Cline, which you can prompt so you can verify what the code actually does without switching to the Mailtrap UI and back to the IDE.

<figure><img src="../.gitbook/assets/cline-sandbox-message.png" alt=""><figcaption></figcaption></figure>

#### Template validation

Using a Mailtrap template ID in your code, but you’re not sure whether it’s the correct one? Just request the list of available templates in your Mailtrap account from Cline:

> List all email templates in my Mailtrap account with their IDs and subject lines

<figure><img src="../.gitbook/assets/cline-template-list.png" alt=""><figcaption></figcaption></figure>

Not satisfied with the subject line of your template? Use a prompt such as this one to edit it:

> Update the subject of the Welcome Email template to “Welcome aboard!”

<figure><img src="../.gitbook/assets/cline-template-subject-update.png" alt=""><figcaption></figcaption></figure>

#### Sending emails to your teammate

You can also ask your teammates’ opinion on an email design or a template you’re working on in your Sandbox by prompting Cline, no need to leave the editor. For instance:

> Send the latest email from my sandbox to teammate@example.com and ask for feedback on the design

<figure><img src="../.gitbook/assets/cline-forward-sandbox-email.png" alt=""><figcaption></figcaption></figure>
