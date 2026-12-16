---
description: >-
  Send Neon Managed Better Auth sign-in codes, magic links, and email
  verification and password reset emails through Mailtrap, with custom SMTP
  or with webhooks and Email Templates.
---

# Send Managed Better Auth emails with Mailtrap

[Managed Better Auth](https://neon.com/docs/auth/overview) sends sign-in codes and magic links, and codes or links that verify an email address or reset a password. By default, it sends them from a shared Neon address, `auth@mail.myneon.app`, which is rate-limited and meant for development. This guide sends them through Mailtrap instead, in one of two ways:

|                          | Custom SMTP           | Webhooks                         |
| ------------------------ | --------------------- | -------------------------------- |
| Sender                   | Your sending domain   | Your sending domain              |
| Email content            | Neon's default emails | Your Mailtrap Email Templates    |
| Code to run              | None                  | A webhook handler, a Neon Function in this guide |
| Categories in Email Logs | No                    | One per email type               |

#### Prerequisites

Before we start, you'll need:

* A [verified sending domain](https://app.gitbook.com/s/S3xyr7ba7aGO19rc8dSK/general/sending-domain)
* An [API token](https://app.gitbook.com/s/S3xyr7ba7aGO19rc8dSK/general/api-tokens) with access to that domain
* A Neon project with [Managed Better Auth](https://neon.com/docs/auth/overview) enabled
* The [Neon CLI](https://neon.com/docs/cli/install), with your project's folder linked to the Neon project by `neon link`

### Option 1: Custom SMTP

Managed Better Auth sends its default emails through Mailtrap SMTP. The sender changes to your domain, and the content stays the same.

{% stepper %}
{% step %}
### Copy your SMTP credentials

Go to the [**Sending Setup**](https://mailtrap.io/api-smtp/sending-setup) page under **Live Sending**, choose your sending domain, select the **Transactional** stream, and toggle the switch to **SMTP**. See [SMTP integration](https://app.gitbook.com/s/S3xyr7ba7aGO19rc8dSK/email-live-sending/setup/smtp-integration) for details.

| Field    | Value                   |
| -------- | ----------------------- |
| Host     | `live.smtp.mailtrap.io` |
| Port     | `587`                   |
| Username | `api`                   |
| Password | Your API token          |

For an account in the EU region, the host is `live.smtp.eu.mailtrap.io`.
{% endstep %}

{% step %}
### Add the credentials in Neon

{% tabs %}
{% tab title="Neon CLI" %}
From your project's folder, run:

```bash
neon neon-auth config email-provider update --type standard \
  --host live.smtp.mailtrap.io --port 587 \
  --username api --password "$MAILTRAP_API_TOKEN" \
  --sender-email auth@yourdomain.com --sender-name "Your App"
```
{% endtab %}

{% tab title="Neon Console" %}
In the [Neon Console](https://console.neon.tech), open your project and go to **Settings** → **Better Auth**. Under **Email provider**, click **Configure email provider**, select **Custom SMTP provider**, enter the values from the previous step, and click **Save**.
{% endtab %}
{% endtabs %}

Replace `auth@yourdomain.com` with an address on your verified sending domain, and `Your App` with the sender name you want recipients to see.
{% endstep %}

{% step %}
### Send a test email

```bash
neon neon-auth config email-provider test --recipient-email you@example.com
```

The email appears in [Email Logs](https://app.gitbook.com/s/S3xyr7ba7aGO19rc8dSK/email-live-sending/analytics/logs). From now on, Managed Better Auth sends its emails, such as sign-up verification codes, through Mailtrap.
{% endstep %}
{% endstepper %}

{% hint style="info" %}
The settings apply to one Neon branch: the branch your folder is linked to, or the one you pass with `--branch`. A new branch copies the settings of its parent, so branches you create from production send through Email Live Sending too. To send their emails to Email Sandbox instead, see [Test Managed Better Auth emails on Neon branches with Email Sandbox](email-sandbox.md).
{% endhint %}

### Option 2: Webhooks with Email Templates

When a [Managed Better Auth webhook](https://neon.com/docs/auth/guides/webhooks) is subscribed to the `send.otp` and `send.magic_link` events, Managed Better Auth doesn't send those emails itself. It calls your webhook handler with the code or link, and the handler sends it with a Mailtrap [Email Template](https://app.gitbook.com/s/S3xyr7ba7aGO19rc8dSK/general/email-templates). In this guide, the handler is a [Neon Function](https://neon.com/docs/compute/functions/overview) in your Neon project.

{% stepper %}
{% step %}
### Create the templates

Go to **Email Live Sending** → **Email Templates** and click **New Template**. Create one template for each email your app sends, and give each one its own category, so you can filter them in Email Logs:

| Email                   | Managed Better Auth event                        | Template variable |
| ----------------------- | ------------------------------------------------ | ----------------- |
| Sign-in code            | `send.otp` with type `sign-in`                   | `{{otp_code}}`    |
| Email verification code | `send.otp` with type `email-verification`        | `{{otp_code}}`    |
| Password reset code     | `send.otp` with type `forget-password`           | `{{otp_code}}`    |
| Magic link              | `send.magic_link` with type `sign-in`            | `{{link_url}}`    |
| Email verification link | `send.magic_link` with type `email-verification` | `{{link_url}}`    |
| Password reset link     | `send.magic_link` with type `forget-password`    | `{{link_url}}`    |

The email verification method in your Managed Better Auth settings decides whether users verify their address with a code or a link. Your app decides whether a password reset sends a code or a link. Magic links come from the [Magic Link plugin](https://neon.com/docs/auth/guides/plugins/magic-link), so you need that template only if you turn the plugin on. Copy the UUID of each template.
{% endstep %}

{% step %}
### Add the function

In your project's folder, install the Mailtrap Node.js SDK and the Neon config package:

```bash
npm install mailtrap @neon/config
```

Declare the function and its environment variables in `neon.ts`:

{% code title="neon.ts" %}
```typescript
import { defineConfig } from "@neon/config/v1";

export default defineConfig({
  auth: true,
  functions: {
    authwebhook: {
      name: "Mailtrap auth emails",
      source: "./functions/authwebhook/index.ts",
      env: {
        MAILTRAP_API_KEY: { value: process.env.MAILTRAP_API_KEY, required: true },
        MAILTRAP_SENDER_EMAIL: { value: process.env.MAILTRAP_SENDER_EMAIL, required: true },
        MAILTRAP_SENDER_NAME: { value: process.env.MAILTRAP_SENDER_NAME, required: true },
        MAILTRAP_TEMPLATE_SIGN_IN_CODE: { value: process.env.MAILTRAP_TEMPLATE_SIGN_IN_CODE, required: false },
        MAILTRAP_TEMPLATE_VERIFICATION_CODE: { value: process.env.MAILTRAP_TEMPLATE_VERIFICATION_CODE, required: false },
        MAILTRAP_TEMPLATE_PASSWORD_RESET_CODE: { value: process.env.MAILTRAP_TEMPLATE_PASSWORD_RESET_CODE, required: false },
        MAILTRAP_TEMPLATE_MAGIC_LINK: { value: process.env.MAILTRAP_TEMPLATE_MAGIC_LINK, required: false },
        MAILTRAP_TEMPLATE_VERIFICATION_LINK: { value: process.env.MAILTRAP_TEMPLATE_VERIFICATION_LINK, required: false },
        MAILTRAP_TEMPLATE_PASSWORD_RESET_LINK: { value: process.env.MAILTRAP_TEMPLATE_PASSWORD_RESET_LINK, required: false },
      },
    },
  },
});
```
{% endcode %}

Then add the handler. It checks the signature of each webhook, picks the template for the email type, and sends the email with the Mailtrap Email API:

{% code title="functions/authwebhook/index.ts" lineNumbers="true" %}
```typescript
import crypto from "node:crypto";
import { MailtrapClient } from "mailtrap";

// One Mailtrap template per email type. Each environment variable holds a template UUID.
const TEMPLATES: Record<string, string> = {
  "send.otp:sign-in": "MAILTRAP_TEMPLATE_SIGN_IN_CODE",
  "send.otp:email-verification": "MAILTRAP_TEMPLATE_VERIFICATION_CODE",
  "send.otp:forget-password": "MAILTRAP_TEMPLATE_PASSWORD_RESET_CODE",
  "send.magic_link:sign-in": "MAILTRAP_TEMPLATE_MAGIC_LINK",
  "send.magic_link:email-verification": "MAILTRAP_TEMPLATE_VERIFICATION_LINK",
  "send.magic_link:forget-password": "MAILTRAP_TEMPLATE_PASSWORD_RESET_LINK",
};

type NeonAuthEvent = {
  event_type: string;
  user: { email: string };
  event_data: {
    otp_code?: string;
    otp_type?: string;
    link_url?: string;
    link_type?: string;
  };
};

const mailtrap = new MailtrapClient({ token: process.env.MAILTRAP_API_KEY! });

// Verifies the Ed25519 signature that Managed Better Auth adds to each webhook.
// Neon Functions receive the headers with the Neon-Better-Auth- prefix.
async function verify(rawBody: string, headers: Headers): Promise<NeonAuthEvent> {
  const signature = headers.get("neon-better-auth-signature");
  const kid = headers.get("neon-better-auth-signature-kid");
  const timestamp = headers.get("neon-better-auth-timestamp");
  if (!signature || !kid || !timestamp) throw new Error("Missing signature headers");
  if (Date.now() - Number(timestamp) > 5 * 60 * 1000) throw new Error("Webhook is too old");

  const { keys } = await (await fetch(process.env.NEON_AUTH_JWKS_URL!)).json();
  const jwk = keys.find((key: { kid: string }) => key.kid === kid);
  if (!jwk) throw new Error(`Unknown signing key ${kid}`);

  const [header, , sig] = signature.split(".");
  const payload = Buffer.from(
    `${timestamp}.${Buffer.from(rawBody).toString("base64url")}`,
  ).toString("base64url");
  const valid = crypto.verify(
    null,
    Buffer.from(`${header}.${payload}`),
    crypto.createPublicKey({ key: jwk, format: "jwk" }),
    Buffer.from(sig, "base64url"),
  );
  if (!valid) throw new Error("Invalid signature");
  return JSON.parse(rawBody);
}

export default {
  async fetch(request: Request): Promise<Response> {
    let event: NeonAuthEvent;
    try {
      event = await verify(await request.text(), request.headers);
    } catch (error) {
      console.error(error);
      return new Response("Unauthorized", { status: 401 });
    }

    const { event_type, event_data, user } = event;
    const type = event_type === "send.otp" ? event_data.otp_type : event_data.link_type;
    const templateUuid = process.env[TEMPLATES[`${event_type}:${type}`] ?? ""];
    if (!templateUuid) {
      console.error(`No Mailtrap template for ${event_type} (${type})`);
      return new Response("No template for this email", { status: 422 });
    }

    try {
      await mailtrap.send({
        from: { name: process.env.MAILTRAP_SENDER_NAME!, email: process.env.MAILTRAP_SENDER_EMAIL! },
        to: [{ email: user.email }],
        template_uuid: templateUuid,
        template_variables: {
          otp_code: event_data.otp_code ?? "",
          link_url: event_data.link_url ?? "",
        },
      });
    } catch (error) {
      console.error(error);
      return new Response("Mailtrap send failed", { status: 500 });
    }
    return new Response(null, { status: 200 });
  },
};
```
{% endcode %}

Neon Function URLs are public, so the handler rejects any request without a valid Managed Better Auth signature. It reads the signing keys from `NEON_AUTH_JWKS_URL`, which Neon sets on the function because `neon.ts` declares `auth: true`.
{% endstep %}

{% step %}
### Deploy the function

Save your Mailtrap values in `.env.production`, and keep the file out of your repository:

{% code title=".env.production" %}
```bash
MAILTRAP_API_KEY=YOUR_MAILTRAP_API_TOKEN
MAILTRAP_SENDER_EMAIL=auth@yourdomain.com
MAILTRAP_SENDER_NAME=Your App
MAILTRAP_TEMPLATE_SIGN_IN_CODE=YOUR_TEMPLATE_UUID
MAILTRAP_TEMPLATE_VERIFICATION_CODE=YOUR_TEMPLATE_UUID
MAILTRAP_TEMPLATE_PASSWORD_RESET_CODE=YOUR_TEMPLATE_UUID
MAILTRAP_TEMPLATE_MAGIC_LINK=YOUR_TEMPLATE_UUID
MAILTRAP_TEMPLATE_VERIFICATION_LINK=YOUR_TEMPLATE_UUID
MAILTRAP_TEMPLATE_PASSWORD_RESET_LINK=YOUR_TEMPLATE_UUID
```
{% endcode %}

Leave out the template variables of emails your app doesn't send. Then deploy:

```bash
neon deploy --env .env.production
```

The output lists the function URL, for example `https://br-cool-darkness-123456-authwebhook.compute.c-1.us-east-2.aws.neon.tech/`.
{% endstep %}

{% step %}
### Subscribe the function to the email events

{% tabs %}
{% tab title="Neon CLI" %}
```bash
neon neon-auth config webhook update --enabled true \
  --url YOUR_FUNCTION_URL \
  --enabled-events send.otp send.magic_link
```
{% endtab %}

{% tab title="Neon Console" %}
In the [Neon Console](https://console.neon.tech), open your project and go to **Settings** → **Better Auth** → **Webhooks**. Turn on **Enable Webhooks**, set **Webhook URL** to your function URL, select **Send OTP** and **Send Magic Link** under **Enabled Events**, and save.
{% endtab %}
{% endtabs %}

Sign in to your app with an email code. The email arrives from your sending domain, and in Email Logs it shows the category of its template.
{% endstep %}
{% endstepper %}

{% hint style="warning" %}
While the function is subscribed to these events, Managed Better Auth sends no email of its own for them. If the function fails, or has no template for an email type, the user gets no email. A magic link sign-in or a request for a verification link then returns a `WEBHOOK_DELIVERY_FAILED` error, but a request for a code or a password reset link still reports success. The function logs the reason with `console.error`.
{% endhint %}

### Learn more

For an overview of the ways to use Mailtrap with Neon, see [Neon](README.md). For more about the Managed Better Auth events and their payloads, see [Customize emails](https://neon.com/docs/auth/guides/customize-emails) and [Webhooks](https://neon.com/docs/auth/guides/webhooks) in the Neon docs. For the Mailtrap side, see the [Email Live Sending API integration guide](https://app.gitbook.com/s/S3xyr7ba7aGO19rc8dSK/email-live-sending/setup/api-integration) and the [Mailtrap Node.js SDK](https://github.com/mailtrap/mailtrap-nodejs).
