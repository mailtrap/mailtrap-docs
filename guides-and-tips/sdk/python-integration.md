---
description: >-
  Learn how to integrate Mailtrap with Python apps and projects for email
  sending using SDK, SMTP, and RESTful API.
cover: ../.gitbook/assets/python-cover.png
coverY: 0
---

# Python

<a href="https://github.com/mailtrap/mailtrap-python" class="button primary">Mailtrap Python SDK on GitHub</a>

### Overview

Mailtrap can be integrated with Python apps and projects for email sending purposes.

### Email Live Sending for Python

#### SDK Integration

The [Mailtrap Python SDK](https://github.com/mailtrap/mailtrap-python) is a Pythonic library for sending transactional and bulk emails with full type hints support. The SDK supports:

* Transactional email sending
* Batch email sending
* Template management
* [Contacts and segments management](https://github.com/mailtrap/mailtrap-python/blob/main/examples/contacts/contact_segments.py)
* Sandbox testing
* Account management
* Type hints for better IDE support

{% hint style="info" %}
Using Django? See the [Anymail guide](../guides/anymail.md) to send through Mailtrap with Django's built-in email functions.
{% endhint %}

### Installation

Install the SDK using pip:

{% code title="pip" %}
```bash
pip install mailtrap
```
{% endcode %}

### Minimal Example

Here's a minimal example to send your first email:

{% code title="send_email.py" %}
```python
import mailtrap as mt

API_TOKEN = "<YOUR_API_TOKEN>"  # your API key here https://mailtrap.io/settings/api-tokens

client = mt.MailtrapClient(token=API_TOKEN)

# Create mail object
mail = mt.Mail(
    sender=mt.Address(email="sender@example.com", name="John Smith"),
    to=[mt.Address(email="recipient@example.com")],
    subject="You are awesome!",
    text="Congrats for sending test email with Mailtrap!",
)

client.send(mail)
```
{% endcode %}

{% hint style="info" %}
Get your API token from your Mailtrap account under **Settings → API Tokens**.
{% endhint %}

#### SMTP Integration

To integrate SMTP with your Python app, navigate to the **Integrations** tab, choose the desired Python framework, and copy-paste the credentials or ready-made code snippets.

{% hint style="info" %}
SMTP integration is compatible with any Python framework or library that sends emails using SMTP.
{% endhint %}

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/Screenshot 2026-12-02 at 11.50.36.png" alt=""><figcaption></figcaption></figure></div>

For more information read the [SMTP Integration article](https://app.gitbook.com/s/S3xyr7ba7aGO19rc8dSK/email-live-sending/setup/smtp-integration).

#### RESTful API Integration

To integrate Mailtrap using RESTful API, use the configuration available among **Code samples** under the API section.

API integration can be used with any Python framework or library that supports HTTP requests. For more details, refer to the [API documentation](https://api-docs.mailtrap.io/docs/mailtrap-api-docs/5tjdeg9545058-mailtrap-api).

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/Screenshot 2026-12-02 at 11.50.58 (1).png" alt=""><figcaption></figcaption></figure></div>

Read more about API integration in the [dedicated article](https://app.gitbook.com/s/S3xyr7ba7aGO19rc8dSK/email-live-sending/setup/api-integration).

### Inbound Email for Python

To integrate Inbound Email for Python, open your inbox and use the configuration available among **Code samples**.

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/Screenshot 2026-12-02 at 13.48.44.png" alt=""><figcaption></figcaption></figure></div>
