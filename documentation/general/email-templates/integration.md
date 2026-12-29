---
description: >-
  Learn how to integrate Mailtrap email templates with Email Live Sending or
  Sandbox.
---

# Integration

The **Integration** tab on a template page gives you the credentials and code samples to send the template from your application, either to live recipients or to a Sandbox.

| Switch       | Sends to                      | Use it for                      |
| ------------ | ----------------------------- | ------------------------------- |
| Sandbox      | Real recipients               | Production sends                |
| Live Sending | A sandbox, no real recipients | Testing your code and variables |

### How to send to a Sandbox

Before sending your email templates to production, it's important to test them in a safe environment. Mailtrap Email Sandbox allows you to test your templates, preview how they render, and verify that all variables are working correctly.

{% @arcade/embed flowId="9uF1XI537kgKMP1RyZxw" url="https://app.arcade.software/share/9uF1XI537kgKMP1RyZxw" %}

* Navigate to **Templates** in the menu on the left.
* Click the template you want to call using the API.
* Open the **Integration** tab.
* Toggle the switch to **Sandbox**.
* And click **Integrate**.
* Select the desired sandbox from the dropdown menu to reveal its credentials. Copy the Host, API Token, Template UUID, and Sandbox ID. Alternatively, you can also use one of the pre-made Code Samples.
* Paste the code into your project and customize it if needed. Then, run the code to send an email to the selected Email Testing sandbox.
* Finally, check the sandbox you specified in the script.

The Tech Info tab contains the link to the template you tested and lists all the variables used in the template.

For more details, [open the API docs](https://docs.mailtrap.io/developers) and go to [Sandbox API](https://docs.mailtrap.io/developers/email-sandbox/send-test-emails) → Test Emails → Send email (including templates). Under Body, click the dropdown menu, and choose `EmailFromTemplate`.

### How to send with Live Sending

Once you've created, customized, and tested your email template, you can integrate it with your application using the Email API or SMTP. This guide shows you how to get the necessary credentials and code samples to send emails using your templates.

{% @arcade/embed flowId="o6ZYucIUk0B04K4hWaQy" url="https://app.arcade.software/share/o6ZYucIUk0B04K4hWaQy" %}

* Navigate to **Templates** in the menu on the left.
* Click the template you want to call using the API.
* Open the **Integration** tab.
* With **Live Sending** toggled on, click Integrate under Transactional Stream or Bulk Stream.
* Copy the necessary credentials, such as Host, API Token, and Template UUID.
* Alternatively, under Code Samples, choose the desired language and copy the sample configuration already containing the necessary credentials. Mailtrap's official SDKs ([Node.js](https://github.com/railsware/mailtrap-nodejs), [Python](https://github.com/railsware/mailtrap-python), [PHP](https://github.com/railsware/mailtrap-php), and [Ruby](https://github.com/railsware/mailtrap-ruby)) also support the templates feature.
* Paste the code into your project and customize it if needed. Then, run the code to send an email to the email address you indicated in your script.

For more details, [open the API docs](https://docs.mailtrap.io/developers) and go to Email Live Sending → Transactional → Send transactional email for the transactional stream, or Email Live Sending → Bulk → Send bulk email for the bulk stream. Under Body, click the dropdown menu, and choose `EmailFromTemplate`.

{% hint style="info" %}
These official Mailtrap SDKs can send templates: <a href="https://github.com/mailtrap/mailtrap-nodejs" target="_blank">Node.js</a>, <a href="https://github.com/mailtrap/mailtrap-python" target="_blank">Python</a>, <a href="https://github.com/mailtrap/mailtrap-php" target="_blank">PHP</a>, <a href="https://github.com/mailtrap/mailtrap-ruby" target="_blank">Ruby</a>, <a href="https://github.com/mailtrap/mailtrap-java" target="_blank">Java</a>, <a href="https://github.com/mailtrap/mailtrap-dotnet" target="_blank">.NET</a> and <a href="https://github.com/mailtrap/mailtrap-go" target="_blank">Go</a>. For the API reference, see <a href="https://docs.mailtrap.io/api-docs/email-sending/transactional/send-transactional-email" target="_blank">Send transactional email</a> and <a href="https://docs.mailtrap.io/api-docs/email-sending/bulk/send-bulk-email" target="_blank">Send bulk email</a>.

To create and update templates from your code, see the <a href="https://docs.mailtrap.io/api-docs/templates/templates" target="_blank">Templates API</a>.
{% endhint %}
