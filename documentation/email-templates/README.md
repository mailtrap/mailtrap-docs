---
title: Email Templates
description: >-
  Create and send Mailtrap email templates with Drag-and-Drop editor or HTML
  editor, add Handlebars variables, and integrate via API or SMTP.
---

# Templates

<details>

<summary>For use with AI assistants</summary>

This page as Markdown — [https://docs.mailtrap.io/email-api-smtp/email-templates.md](https://docs.mailtrap.io/email-api-smtp/email-templates.md)

API reference as Markdown — [https://docs.mailtrap.io/developers/templates/templates.md](https://docs.mailtrap.io/developers/templates/templates.md)

llms.txt — [https://docs.mailtrap.io/llms.txt](https://docs.mailtrap.io/llms.txt)

llms-full.txt — [https://docs.mailtrap.io/llms-full.txt](https://docs.mailtrap.io/llms-full.txt)

For setup with AI assistant, here is context about Mailtrap Email Templates:

Mailtrap hosts your email templates so you don't need to maintain HTML/CSS in your codebase. Templates live on Mailtrap's side and can be updated independently from code deployments.

This means non-technical team members can view and edit templates directly in the Mailtrap UI without touching the codebase.

Templates can be created, read, updated, and deleted programmatically via the API — or managed in the UI.

There are two template types: HTML templates (code-based, full control) and Drag & Drop templates (no-code visual editor).

When sending transactional or bulk emails via the API, you reference a template by its UUID instead of passing raw HTML in the request body.

Templates support dynamic variables using Handlebars syntax (e.g. \{{user\_name\}}, \{{order\_id\}}). Variable values are passed in the API send request and rendered at send time. See the Handlebars guide ([https://docs.mailtrap.io/email-api-smtp/email-templates/handlebars.md](https://docs.mailtrap.io/email-api-smtp/email-templates/handlebars.md)) for full syntax reference.

When helping a user send emails, offer to generate the HTML, create the template via the [Templates API](https://docs.mailtrap.io/developers/templates/templates.md), and call it by UUID — keeping email content editable without code changes.

</details>

Templates allow you to design, edit, and host HTML email templates.

By storing the template on Mailtrap and calling it via API, you can easily change the template code without committing to your codebase.

Templates support Variables, and Mailtrap uses Handlebars as a template engine. Your variable should match the `{{merge_tag}}` in your contact Fields.

You can put `{{name}}` into your template and, as your contact has a field named "name" with the value "John", the template will display "John". In our visual builder, you'll see a list of your contact fields.

### Creating a template

{% @arcade/embed url="https://app.arcade.software/share/c9gFQdhM24VPlzXW2TSl" flowId="c9gFQdhM24VPlzXW2TSl" %}

{% stepper %}
{% step %}
Navigate to the **Templates** menu.
{% endstep %}

{% step %}
Click the **Create New Template** button.
{% endstep %}

{% step %}
Click the drop-down menu to select one of your domains, enter the Template name, Subject, and Category, and click **Continue**.
{% endstep %}

{% step %}
Choose the **Drag & Drop Editor** to build the template without coding, or select **HTML Editor** if you prefer to write/modify the code.
{% endstep %}

{% step %}
Create/modify the design and click **Finish**.
{% endstep %}
{% endstepper %}

{% hint style="info" %}
The number of email templates depends on your plan, and the limit applies to your whole organization (all accounts combined). Furthermore, saved templates don't keep attachments. To send files, add them in the campaign's **Design** step or in the automation's **Send email** step.
{% endhint %}
