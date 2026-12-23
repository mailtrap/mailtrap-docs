---
description: >-
  Comprehensive guide to integrate Mailtrap with Vercel for live email sending,
  sandbox testing, and inbound email.
cover: ../../.gitbook/assets/vercel-cover.png
coverY: 0
---

# Vercel

You can integrate Mailtrap with Vercel in three ways, through:

* Environment variables added to your project
* Vercel Connect, which supplies Mailtrap credentials at runtime
* Vercel AI SDK tools, which let your AI agents send, read, and reply to email

With these options, your Vercel apps can send emails through Mailtrap, test them in Email Sandbox, receive inbound email, and use the Mailtrap API.

### Integration options

Mailtrap offers three main integration approaches with Vercel:

#### **Native Vercel integration (environment variables)**

Install the Mailtrap integration from Mailtrap’s Integrations page to automatically add Mailtrap credentials to your Vercel project as environment variables. This approach is ideal for apps that read their configuration from environment variables and switch between testing and production sending.

**Key features**:

* Mailtrap credentials are added to your project automatically, with no manual copying
* Separate variables for the Development, Preview, and Production environments
* Switch between Email Sandbox and live sending per environment
* An API token generated at the domain level during setup

See the native Vercel integration guide for detailed setup instructions.

{% content-ref url="integration.md" %}
[integration.md](integration.md)
{% endcontent-ref %}

#### **Vercel Connect (runtime credentials)**

Create a Mailtrap connector in Vercel, and your apps and AI agents request Mailtrap credentials at runtime instead of storing an API key in environment variables. This approach is ideal for AI-built apps and agents that should never see the API key.

**Key features**:

* The Mailtrap API key never appears in your app’s code or environment variables
* Credentials are requested at runtime through the Vercel Connect SDK
* One shared API key on the connector, which you can update or rotate in one place
* Works with the Email API, Email Sandbox, and the Inbound Email API

See the Vercel Connect guide for detailed setup instructions.

{% content-ref url="connect.md" %}
[connect.md](connect.md)
{% endcontent-ref %}

#### **Vercel AI SDK (tools for AI agents)**

Install the `mailtrap-ai-sdk` package and add its ready-made tools to your AI SDK agent, so it can send emails and handle incoming ones without you writing the tools yourself. This approach is ideal for agents built with the AI SDK that need to work with email.

**Key features**:

* Tools for sending emails and templates, testing in Email Sandbox, and reading and replying to inbound email
* Works with any model the AI SDK supports, in any Node.js app
* Lets you give the agent all the tools or only the ones it needs, and limit it to one inbox
* Supports the AI SDK’s tool approval, so a person can approve emails before they’re sent

The tools need a Mailtrap API token. Set it as the `MAILTRAP_API_TOKEN` environment variable, or pass it in code with the `token` option, for example when you get it from Vercel Connect.

{% hint style="info" %}
The native Vercel integration saves the token as `MAILTRAP_API_KEY`. To send emails with it, pass it in code: `mailtrapSendingTools({ token: process.env.MAILTRAP_API_KEY })`. This token is generated for your sending domain, so for the inbound tools, use a token with access to your inboxes.
{% endhint %}

See the Vercel AI SDK guide for detailed setup instructions.

{% content-ref url="ai-sdk.md" %}
[ai-sdk.md](ai-sdk.md)
{% endcontent-ref %}

#### Which integration should you choose?

**Choose the native integration if you**:

* Want the quickest setup with no code changes to how your app reads credentials
* Already use environment variables for your app’s configuration
* Want separate testing and production settings for each Vercel environment
* Only need to send emails, in testing or production

**Choose Vercel Connect if you**:

* Don’t want the API key stored in environment variables
* Are building an AI agent that sends or reads emails without the model seeing the API key
* Built your app with v0
* Need the Inbound Email API, for example to give an agent its own email address
* Want to rotate the API key in one place without redeploying

**Choose the Vercel AI SDK tools if you**:

* Are building an agent with the AI SDK and want it to send, read, or reply to emails
* Want ready-made email tools instead of writing your own on top of the Mailtrap API
* Want a person to approve emails before the agent sends them

You can combine the AI SDK tools with either of the other two options, which supply the API token the tools use.

#### Getting started

The integration guides above contain step-by-step instructions and code examples. Choose the option that best fits your use case and follow the corresponding guide.
