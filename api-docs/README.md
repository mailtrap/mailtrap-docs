---
title: Mailtrap API Reference
description: Complete API documentation for the Mailtrap email platform
icon: code
---

# Overview

{% if visitor.claims.unsigned.region != "eu" %}
{% hint style="info" %}
Examples show hosts for the **Global** region. Is your account in the EU region? <a href="https://docs.mailtrap.io/developers?visitor.region=eu" class="button secondary">Show EU hosts</a>
{% endhint %}
{% endif %}

{% if visitor.claims.unsigned.region == "eu" %}
{% hint style="info" %}
Examples show hosts for the **EU** region where they can. API reference pages and SDK examples still show Global hosts: use `eu.mailtrap.io`, `send.api.eu.mailtrap.io`, `bulk.api.eu.mailtrap.io` and `sandbox.api.eu.mailtrap.io` instead. <a href="https://docs.mailtrap.io/developers?visitor.region=global" class="button secondary">Show Global hosts</a>
{% endhint %}
{% endif %}

Welcome to the Mailtrap API documentation. Our APIs provide comprehensive access to email sending, testing, contact management, and account administration features.

The Mailtrap API follows REST principles. Authenticated users can interact with any endpoint using standard HTTP methods. All requests must be sent over HTTPS, as TLS encryption is enforced.

### LLM & AI Agent Integration

For AI assistants and coding agents: a structured, LLM-optimized version of this documentation is available at [https://docs.mailtrap.io/llms.txt](https://docs.mailtrap.io/llms.txt). It includes API routing instructions, endpoint summaries, and integration guidance formatted for accurate code generation.

## Documentation structure

The API documentation is organized into the following sections:

{% columns %}
{% column width="33.33333333333333%" %}
**Email Live Sending**

Endpoints to send transactional and [bulk](https://docs.mailtrap.io/email-api-smtp/setup/bulk-stream) (promotional) emails, as well as manage sending domains, suppressions, and delivery statistics.
{% endcolumn %}

{% column width="33.33333333333333%" %}
**Email Sandbox**

Endpoints for testing and inspecting emails in a safe environment.\
**Note**: Email Live Sending and Email Sandbox use different base URLs.
{% endcolumn %}

{% column %}
**Email Marketing**

Endpoints to manage [contacts](https://docs.mailtrap.io/email-marketing/contacts), send [email campaigns](https://docs.mailtrap.io/developers/email-marketing/email-campaigns), and get [campaign stats](https://docs.mailtrap.io/developers/email-marketing/campaign-stats).
{% endcolumn %}
{% endcolumns %}

{% columns %}
{% column %}
**Inbound**

Endpoints to receive incoming emails and manage inbound folders, inboxes, messages, and threads.
{% endcolumn %}

{% column %}
**Templates**

Endpoints to manage [email templates](https://docs.mailtrap.io/email-api-smtp/email-templates) used for email sending, email sandbox, and campaigns.
{% endcolumn %}

{% column %}
**Account Management**

Endpoints for programmatic management of account details and access permissions.
{% endcolumn %}
{% endcolumns %}

## Quick Start

{% stepper %}
{% step %}
**Get API Credentials**

{% if visitor.claims.unsigned.region != "eu" %}
1. Navigate to [API Tokens](https://mailtrap.io/settings/api-tokens).
2. Generate a new API token with the required permissions.
{% endif %}

{% if visitor.claims.unsigned.region == "eu" %}
1. Navigate to [API Tokens](https://eu.mailtrap.io/settings/api-tokens).
2. Generate a new API token with the required permissions.
{% endif %}

{% hint style="info" %}
You must have a [verified domain](https://docs.mailtrap.io/email-api-smtp/setup/sending-domain) to send emails.

Keep your API token secure and never expose it in client-side code.
{% endhint %}
{% endstep %}

{% step %}
**Install an SDK**

Choose an SDK for your programming language, or use the API directly with cURL.

Supported SDKs:

{% tabs %}
{% tab title="Node.js" %}
```bash
npm install mailtrap
```
{% endtab %}

{% tab title="Python" %}
```bash
pip install mailtrap
```
{% endtab %}

{% tab title="PHP" %}
```bash
composer require railsware/mailtrap-php
```
{% endtab %}

{% tab title="Ruby" %}
```bash
gem install mailtrap
```
{% endtab %}

{% tab title="Java" %}
```xml
<dependency>
    <groupId>io.mailtrap</groupId>
    <artifactId>mailtrap-java</artifactId>
    <version>[1.11.1,)</version>
</dependency>
```
{% endtab %}

{% tab title=".NET" %}
The .NET SDK is available via [GitHub Packages](https://github.com/mailtrap/mailtrap-dotnet). First, add the GitHub source:

```bash
dotnet nuget add source https://nuget.pkg.github.com/mailtrap/index.json \
  --name github-mailtrap \
  --username GITHUB_USERNAME \
  --password GITHUB_PAT
```

Then install the package:

```bash
dotnet add package Mailtrap -s github-mailtrap
```
{% endtab %}

{% tab title="Go" %}
```bash
go get github.com/mailtrap/mailtrap-go
```
{% endtab %}

{% tab title="Elixir" %}
Add the SDK to your `mix.exs` dependencies:

```elixir
def deps do
  [
    {:mailtrap, "~> 0.2.0"}
  ]
end
```

Then run:

```bash
mix deps.get
```
{% endtab %}
{% endtabs %}
{% endstep %}

{% step %}
**Send your first email**

Below are minimal examples for sending an email:

{% if visitor.claims.unsigned.region == "eu" %}
{% hint style="warning" %}
The SDKs send to the Global region. For an EU account use the cURL example until the SDKs can target the EU region.
{% endhint %}
{% endif %}

{% tabs %}
{% tab title="cURL" %}
{% if visitor.claims.unsigned.region != "eu" %}
```bash
curl -X POST https://send.api.mailtrap.io/api/send \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
    "from": {"email": "sender@example.com", "name": "Mailtrap Test"},
    "to": [{"email": "recipient@example.com"}],
    "subject": "Hello from Mailtrap",
    "text": "Plain text body"
  }'
```
{% endif %}

{% if visitor.claims.unsigned.region == "eu" %}
```bash
curl -X POST https://send.api.eu.mailtrap.io/api/send \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
    "from": {"email": "sender@example.com", "name": "Mailtrap Test"},
    "to": [{"email": "recipient@example.com"}],
    "subject": "Hello from Mailtrap",
    "text": "Plain text body"
  }'
```
{% endif %}
{% endtab %}

{% tab title="Node.js" %}
```javascript
import { MailtrapClient } from "mailtrap";

const mailtrap = new MailtrapClient({
  token: process.env.MAILTRAP_API_KEY, // You can create your API key here https://mailtrap.io/settings/api-tokens
});

mailtrap
  .send({
    from: { name: "Mailtrap Test", email: "sender@example.com" },
    to: [{ email: "recipient@example.com" }],
    subject: "Hello from Mailtrap Node.js",
    text: "Plain text body",
  })
  .then(console.log)
  .catch(console.error);
```
{% endtab %}

{% tab title="Python" %}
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
{% endtab %}

{% tab title="PHP" %}
```php
<?php

use Mailtrap\Helper\ResponseHelper;
use Mailtrap\MailtrapClient;
use Mailtrap\Mime\MailtrapEmail;
use Symfony\Component\Mime\Address;

require __DIR__ . '/vendor/autoload.php';

$mailtrap = MailtrapClient::initSendingEmails(
    apiKey: getenv('MAILTRAP_API_KEY') // your API key here https://mailtrap.io/settings/api-tokens
);

$email = (new MailtrapEmail())
    ->from(new Address('sender@example.com'))
    ->to(new Address('recipient@example.com'))
    ->subject('Hello from Mailtrap PHP')
    ->text('Plain text body');

$response = $mailtrap->send($email);

// Access response body as array (helper optional)
var_dump(ResponseHelper::toArray($response));
```
{% endtab %}

{% tab title="Ruby" %}
```ruby
require 'mailtrap'

# Create mail object
mail = Mailtrap::Mail.from_content(
  from: { email: 'mailtrap@example.com', name: 'Mailtrap Test' },
  to: [
    { email: 'your@email.com' }
  ],
  reply_to: { email: 'support@example.com', name: 'Mailtrap Reply-To' },
  subject: 'You are awesome!',
  text: 'Congrats for sending test email with Mailtrap!'
)

# Create client and send
client = Mailtrap::Client.new(api_key: 'your-api-key')
client.send(mail)

# You can also pass the request parameters directly
client.send(
  from: { email: 'mailtrap@example.com', name: 'Mailtrap Test' },
  to: [
    { email: 'your@email.com' }
  ],
  subject: 'You are awesome!',
  text: 'Congrats for sending test email with Mailtrap!'
)

```
{% endtab %}

{% tab title="Java" %}
```java
import io.mailtrap.client.MailtrapClient;
import io.mailtrap.config.MailtrapConfig;
import io.mailtrap.factory.MailtrapClientFactory;
import io.mailtrap.model.request.emails.Address;
import io.mailtrap.model.request.emails.MailtrapMail;

import java.util.List;

public class MailtrapJavaSDKTest {

    private static final String TOKEN = "<YOUR MAILTRAP TOKEN>";
    private static final String SENDER_EMAIL = "sender@domain.com";
    private static final String RECIPIENT_EMAIL = "recipient@domain.com";

    public static void main(String[] args) {
        final MailtrapConfig config = new MailtrapConfig.Builder()
            .token(TOKEN)
            .build();

        final MailtrapClient client = MailtrapClientFactory.createMailtrapClient(config);

        final MailtrapMail mail = MailtrapMail.builder()
            .from(new Address(SENDER_EMAIL))
            .to(List.of(new Address(RECIPIENT_EMAIL)))
            .subject("Hello from Mailtrap Sending!")
            .text("Welcome to Mailtrap Sending!")
            .build();

        // Send an email using Mailtrap Sending API
        try {
            System.out.println(client.send(mail));
        } catch (Exception e) {
            System.out.println("Caught exception : " + e);
        }
    }
}
```
{% endtab %}

{% tab title=".NET" %}
```csharp
using Mailtrap;
using Mailtrap.Emails.Models;
using Mailtrap.Emails.Requests;

using var mailtrapClientFactory = new MailtrapClientFactory("YOUR_API_TOKEN");
var client = mailtrapClientFactory.CreateClient();

var mail = new SendEmailRequest
{
      From = new EmailAddress("sender@yourdomain.com"),
      To = new[] { new EmailAddress("recipient@example.com") },
      Subject = "Hello from Mailtrap",
      TextBody = "Welcome to Mailtrap Email API!"
};

await client.Email().Send(mail);
```
{% endtab %}

{% tab title="Go" %}
```go
package main

import (
	"context"
	"fmt"
	"log"

	mailtrap "github.com/mailtrap/mailtrap-go"
)

func main() {
	client, err := mailtrap.NewClient("your-api-token")
	if err != nil {
		log.Fatal(err)
	}

	resp, _, err := client.Send(context.Background(), &mailtrap.SendRequest{
		From:    mailtrap.Address{Email: "hello@example.com", Name: "Mailtrap Test"},
		To:      []mailtrap.Address{{Email: "recipient@example.com"}},
		Subject: "Hello from Mailtrap!",
		Text:    "Welcome to Mailtrap Email Sending!",
		HTML:    "<p>Welcome to <strong>Mailtrap</strong> Email Sending!</p>",
	})
	if err != nil {
		log.Fatal(err)
	}
	fmt.Println(resp.MessageIDs)
}
```
{% endtab %}

{% tab title="Elixir" %}
```elixir
client = Mailtrap.Sending.client("PASTE TOKEN HERE")
email = (%Mailtrap.Email{}
  |> Mailtrap.Email.put_from({"From name", "from@example.com"})
  |> Mailtrap.Email.put_to({"Recepient", "recepient@example.com"})
  |> Mailtrap.Email.put_subject("Hi there")
  |> Mailtrap.Email.put_text("General Kenobi"))
Mailtrap.Sending.send(client, email)
```
{% endtab %}
{% endtabs %}
{% endstep %}
{% endstepper %}

### Email Sending Options

#### Transactional emails

Best suited for real-time, one-to-one emails triggered by user actions, such as:

* Order confirmations
* Password resets
* Account notifications
* System alerts
* Welcome emails

**Endpoint**:

<code class="expression">visitor.claims.unsigned.region == "eu" ? "https://send.api.eu.mailtrap.io/api/send" : "https://send.api.mailtrap.io/api/send"</code>

#### Bulk stream

Optimized for high-volume marketing and promotional campaigns, including:

* Newsletters
* Promotional campaigns
* Product announcements
* Marketing emails

**Endpoint**:

<code class="expression">visitor.claims.unsigned.region == "eu" ? "https://bulk.api.eu.mailtrap.io/api/send" : "https://bulk.api.mailtrap.io/api/send"</code>

#### Batch sending

Send up to **500** **emails** in a single API call. Useful for:

* Personalized notifications
* Event invitations
* Account updates
* Targeted campaigns

**Endpoints**:

* Transactional:\
  <code class="expression">visitor.claims.unsigned.region == "eu" ? "https://send.api.eu.mailtrap.io/api/batch" : "https://send.api.mailtrap.io/api/batch"</code>
* Bulk:\
  <code class="expression">visitor.claims.unsigned.region == "eu" ? "https://bulk.api.eu.mailtrap.io/api/batch" : "https://bulk.api.mailtrap.io/api/batch"</code>

### Testing with Email Sandbox

Before going to production, test your email integration using **Email Sandbox**. All official SDKs support Sandbox mode and allow you to easily switch between testing and production environments.

We recommend using environment variables to manage the switch between Sandbox and Production modes.

{% if visitor.claims.unsigned.region == "eu" %}
{% hint style="warning" %}
The SDKs send to the Global region. For an EU account use the cURL example until the SDKs can target the EU region.
{% endhint %}
{% endif %}

{% tabs %}
{% tab title="cURL" %}
{% if visitor.claims.unsigned.region != "eu" %}
```bash
curl -X POST https://sandbox.api.mailtrap.io/api/send/YOUR_SANDBOX_ID \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
    "from": {"email": "sender@example.com", "name": "Mailtrap Test"},
    "to": [{"email": "recipient@example.com"}],
    "subject": "Hello from Mailtrap Sandbox",
    "text": "Plain text body"
  }'
```
{% endif %}

{% if visitor.claims.unsigned.region == "eu" %}
```bash
curl -X POST https://sandbox.api.eu.mailtrap.io/api/send/YOUR_SANDBOX_ID \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
    "from": {"email": "sender@example.com", "name": "Mailtrap Test"},
    "to": [{"email": "recipient@example.com"}],
    "subject": "Hello from Mailtrap Sandbox",
    "text": "Plain text body"
  }'
```
{% endif %}
{% endtab %}

{% tab title="Node.js" %}
Requires the Mailtrap Node.js SDK 6.2.0 or later.

```javascript
import { MailtrapClient } from "mailtrap";

const apiKey = process.env.MAILTRAP_API_KEY;
const isSandbox = process.env.MAILTRAP_USE_SANDBOX === "true";
const sandboxId = isSandbox ? Number(process.env.MAILTRAP_SANDBOX_ID) : undefined; // required only for sandbox

const client = new MailtrapClient({
  token: apiKey,
  sandbox: isSandbox,
  sandboxId, // undefined is ignored for production
});

client
  .send({
    from: {
      name: "Mailtrap Test",
      email: isSandbox ? "sandbox@example.com" : "no-reply@your-domain.com",
    },
    to: [{ email: "recipient@example.com" }],
    subject: isSandbox ? "[SANDBOX] Demo email" : "Welcome onboard",
    text: "This is a minimal body for demonstration purposes.",
  })
  .then(console.log)
  .catch(console.error);
```
{% endtab %}

{% tab title="Python" %}
Requires the Mailtrap Python SDK 3.1.0 or later.

```python
import os
import mailtrap as mt

API_KEY = os.environ["MAILTRAP_API_KEY"]
IS_SANDBOX = os.environ.get("MAILTRAP_USE_SANDBOX", "true").lower() == "true"
SANDBOX_ID = os.environ.get("MAILTRAP_SANDBOX_ID") if IS_SANDBOX else None  # required only for sandbox

client = mt.MailtrapClient(
  token=API_KEY,
  sandbox=IS_SANDBOX,
  sandbox_id=SANDBOX_ID,  # None is ignored for production
)

# Create mail object
mail = mt.Mail(
    sender=mt.Address(email="sender@example.com", name="John Smith"),
    to=[mt.Address(email="recipient@example.com")],
    subject="You are awesome!",
    text="Congrats for sending test email with Mailtrap!",
)

client.send(mail)

```
{% endtab %}

{% tab title="PHP" %}
Requires the Mailtrap PHP SDK 3.18.0 or later.

```php
<?php

use Mailtrap\Helper\ResponseHelper;
use Mailtrap\MailtrapClient;
use Mailtrap\Mime\MailtrapEmail;
use Symfony\Component\Mime\Address;

require __DIR__ . '/vendor/autoload.php';

$apiKey    = getenv('MAILTRAP_API_KEY');
$isSandbox = filter_var(getenv('MAILTRAP_USE_SANDBOX'), FILTER_VALIDATE_BOOL);
$sandboxId = $isSandbox ? getenv('MAILTRAP_SANDBOX_ID') : null; // required only for sandbox

$client = MailtrapClient::initSendingEmails(
    apiKey: $apiKey,
    isSandbox: $isSandbox,
    sandboxId: $sandboxId // null is ignored for production
);

$email = (new MailtrapEmail())
    ->from(new Address($isSandbox ? 'sandbox@example.com' : 'no-reply@your-domain.com'))
    ->to(new Address('recipient@example.com'))
    ->subject($isSandbox ? '[SANDBOX] Demo email' : 'Welcome onboard')
    ->text('This is a minimal body for demonstration purposes.');

$response = $client->send($email);

// Access response body as array (helper optional)
var_dump(ResponseHelper::toArray($response));
```
{% endtab %}

{% tab title="Ruby" %}
Requires the Mailtrap Ruby SDK 2.20.0 or later.

```ruby
require 'mailtrap'

client = Mailtrap::Client.new(api_key: 'your-api-key', sandbox: true, sandbox_id: YOUR_SANDBOX_ID)
client.send(mail)

# You can also pass the request parameters directly
client.send(
  from: { email: 'mailtrap@example.com', name: 'Mailtrap Test' },
  to: [
    { email: 'your@email.com' }
  ],
  subject: 'You are awesome!',
  text: 'Congrats for sending test email with Mailtrap!'
)
```
{% endtab %}

{% tab title="Java" %}
Requires the Mailtrap Java SDK 1.11.0 or later.

```java
import io.mailtrap.client.MailtrapClient;
import io.mailtrap.config.MailtrapConfig;
import io.mailtrap.factory.MailtrapClientFactory;
import io.mailtrap.model.request.emails.Address;
import io.mailtrap.model.request.emails.MailtrapMail;

import java.util.List;

public class MailtrapJavaSDKSandboxTest {

    private static final String TOKEN = "<YOUR MAILTRAP TOKEN>";
    private static final String SENDER_EMAIL = "sender@domain.com";
    private static final String RECIPIENT_EMAIL = "recipient@domain.com";
    private static final long SANDBOX_ID = 1L;

    public static void main(String[] args) {
        final MailtrapConfig config = new MailtrapConfig.Builder()
            .token(TOKEN)
            .sandbox(true)
            .sandboxId(SANDBOX_ID)
            .build();

        final MailtrapClient client = MailtrapClientFactory.createMailtrapClient(config);

        final MailtrapMail mail = MailtrapMail.builder()
            .from(new Address(SENDER_EMAIL))
            .to(List.of(new Address(RECIPIENT_EMAIL)))
            .subject("Hello from Mailtrap Sandbox Sending!")
            .text("Welcome to Mailtrap Sandbox Sending!")
            .build();

        // Send an email using Mailtrap Sending API
        try {
            System.out.println(client.send(mail));
        } catch (Exception e) {
            System.out.println("Caught exception : " + e);
        }
    }
}
```
{% endtab %}

{% tab title=".NET" %}
Requires the Mailtrap .NET SDK 3.10.0 or later.

```csharp
var apiToken = "<API-TOKEN>";
var sandboxId = <SANDBOX-ID>; // Only needed for sandbox
using var mailtrapClientFactory = new MailtrapClientFactory(apiToken);
IMailtrapClient mailtrapClient = mailtrapClientFactory.CreateClient();

SendEmailRequest request = SendEmailRequest
    .Create()
    .From("hello@demomailtrap.co", "Mailtrap Test")
    .To("world@demomailtrap.co")
    .Subject("You are awesome!")
    .Text("Congrats for sending test email with Mailtrap!");

SendEmailResponse? response = await mailtrapClient
    .Sandbox(sandboxId)
    .Send(request);
```
{% endtab %}
{% endtabs %}

#### How Sandbox works

Sandbox emails are captured in your Sandbox instead of being delivered to real recipients.

To find your **Sandbox ID**:

1. Open your Sandbox in Mailtrap.
2. Copy the ID from the Sandbox URL.

**Example**: <code class="expression">visitor.claims.unsigned.region == "eu" ? "https://eu.mailtrap.io/sandboxes/2564102" : "https://mailtrap.io/sandboxes/2564102"</code>\
Sandbox ID: **2564102**
