---
description: >-
  Send the Managed Better Auth emails of Neon preview branches to Mailtrap Email
  Sandbox, and read sign-in codes from the Sandbox API in end-to-end tests.
---

# Test Managed Better Auth emails on Neon branches with Email Sandbox

Every [Neon branch](https://neon.com/docs/introduction/branching) has its own copy of your database and its own [Managed Better Auth settings](https://neon.com/docs/auth/branching-authentication), including the email provider. This guide keeps your production branch on Email Live Sending and points each preview branch at [Email Sandbox](https://app.gitbook.com/s/S3xyr7ba7aGO19rc8dSK/getting-started/email-sandbox), so the sign-up and sign-in emails your preview environments and tests send are caught in a sandbox instead of reaching real inboxes.

It also shows an end-to-end test that signs in on a preview branch with an email code it reads from the [Sandbox API](https://app.gitbook.com/s/S3xyr7ba7aGO19rc8dSK/email-sandbox/setup/sandbox-api-integration).

{% hint style="danger" %}
A new branch starts with its parent's Managed Better Auth settings, including the email provider and the webhooks. A preview branch created from production sends real emails, through Email Live Sending or through your production webhook handler, until you switch it to Email Sandbox.
{% endhint %}

#### Prerequisites

Before we start, you'll need:

* A production branch that sends Managed Better Auth emails through Mailtrap. See [Send Managed Better Auth emails with Mailtrap](managed-better-auth.md).
* A sandbox for your preview branches. Every Mailtrap account starts with one, named **My Sandbox**. Preview branches can share a sandbox, because the test below uses a new test address on every run and finds its email by that address. Your [Email Sandbox plan](https://app.gitbook.com/s/S3xyr7ba7aGO19rc8dSK/account-and-organization/billing/plans#email-sandbox) sets how many sandboxes you can create and how many emails each one accepts every 10 seconds.
* An [API token](https://app.gitbook.com/s/S3xyr7ba7aGO19rc8dSK/general/api-tokens) with access to that sandbox, for the test.
* A [Neon API key](https://neon.com/docs/manage/api-keys) for your CI, and the [Neon CLI](https://neon.com/docs/cli/install) installed there with `npm i -g neon@latest`. The CLI reads the key from the `NEON_API_KEY` environment variable.

### Set up

{% stepper %}
{% step %}
### Copy the sandbox's SMTP credentials

Go to **Sandboxes**, open your sandbox, and under the **Integration** tab, select **SMTP**. See [Sandbox SMTP integration](https://app.gitbook.com/s/S3xyr7ba7aGO19rc8dSK/email-sandbox/setup/sandbox-smtp-integration) for details.

| Field    | Value                                                                          |
| -------- | ------------------------------------------------------------------------------ |
| Host     | `sandbox.smtp.mailtrap.io`, or `sandbox.smtp.eu.mailtrap.io` for an EU account |
| Port     | `587`                                                                          |
| Username | The sandbox's username                                                         |
| Password | The sandbox's password                                                         |

You also need the sandbox ID for the test. List your sandboxes with their IDs:

```bash
curl -s -H "Authorization: Bearer YOUR_MAILTRAP_API_TOKEN" https://mailtrap.io/api/sandboxes
```

For an account in the EU region, use `https://eu.mailtrap.io` in place of `https://mailtrap.io`.
{% endstep %}

{% step %}
### Store the credentials in your CI

Add these values as secrets of your CI, for example GitHub Actions secrets:

* `NEON_API_KEY` and `NEON_PROJECT_ID`
* `MAILTRAP_SANDBOX_USERNAME` and `MAILTRAP_SANDBOX_PASSWORD`
* `MAILTRAP_API_TOKEN` and `MAILTRAP_SANDBOX_ID`, for the test

The script in the next step also reads the pull request number from `PR_NUMBER`, which GitHub Actions doesn't set for you, and checks that the pull request is still open with the GitHub CLI, which GitHub-hosted runners include. Pass the number and the job's GitHub token with the secrets, and let the token read pull requests:

```yaml
permissions:
  contents: read
  pull-requests: read
env:
  PR_NUMBER: ${{ github.event.pull_request.number }}
  GH_TOKEN: ${{ github.token }}
  NEON_API_KEY: ${{ secrets.NEON_API_KEY }}
  NEON_PROJECT_ID: ${{ secrets.NEON_PROJECT_ID }}
  MAILTRAP_SANDBOX_USERNAME: ${{ secrets.MAILTRAP_SANDBOX_USERNAME }}
  MAILTRAP_SANDBOX_PASSWORD: ${{ secrets.MAILTRAP_SANDBOX_PASSWORD }}
  MAILTRAP_API_TOKEN: ${{ secrets.MAILTRAP_API_TOKEN }}
  MAILTRAP_SANDBOX_ID: ${{ secrets.MAILTRAP_SANDBOX_ID }}
```
{% endstep %}

{% step %}
### Switch each preview branch to Email Sandbox

Run this script in your CI for each pull request, before you deploy the preview of your app. It creates a branch named `preview/pr-<number>` from production, points its email provider at your sandbox, and turns off the webhooks it copied from production. If an earlier run already created the branch, the script reuses it, so a rerun also finishes a setup that failed halfway. The script uses `jq`, which GitHub-hosted runners include:

{% code title="preview-branch.sh" lineNumbers="true" %}
```bash
#!/usr/bin/env bash
set -euo pipefail

BRANCH="preview/pr-${PR_NUMBER}"

# Check whether an earlier run created the branch. An API error stops the script here.
BRANCHES=$(neon branches list --project-id "$NEON_PROJECT_ID" -o json)
EXISTS=$(jq --arg name "$BRANCH" 'any(.[]; .name == $name)' <<< "$BRANCHES")

# If the pull request closed before this run started, delete the branch instead,
# and fail, so that the steps after this script, such as the deployment, don't run.
PR_STATE=$(gh pr view "$PR_NUMBER" --repo "$GITHUB_REPOSITORY" --json state -q .state)
if [ "$PR_STATE" != "OPEN" ]; then
  if [ "$EXISTS" = true ]; then
    neon branches delete --project-id "$NEON_PROJECT_ID" "$BRANCH"
  fi
  echo "Pull request #${PR_NUMBER} is closed, so its branch is deleted instead of set up." >&2
  exit 1
fi

# Create the branch from production, unless an earlier run created it.
# A new branch starts with production's email settings.
if [ "$EXISTS" != true ]; then
  neon branches create --project-id "$NEON_PROJECT_ID" --name "$BRANCH" --parent main -o json > /dev/null
fi

# Send the branch's auth emails to Email Sandbox instead.
neon neon-auth config email-provider update \
  --project-id "$NEON_PROJECT_ID" --branch "$BRANCH" \
  --type standard \
  --host sandbox.smtp.mailtrap.io --port 587 \
  --username "$MAILTRAP_SANDBOX_USERNAME" --password "$MAILTRAP_SANDBOX_PASSWORD" \
  --sender-email auth@yourdomain.com --sender-name "Your App"

# Turn off the webhooks the branch copied from production, so that emails go through SMTP.
neon neon-auth config webhook update \
  --project-id "$NEON_PROJECT_ID" --branch "$BRANCH" --enabled false
```
{% endcode %}

Replace `main` with the name of your production branch, and `auth@yourdomain.com` and `Your App` with your sender address and name. For an account in the EU region, use `sandbox.smtp.eu.mailtrap.io` as the host.

The last command turns off all webhooks on the preview branch. If the preview branch needs webhooks for other events, such as `user.created`, keep them on and leave out `send.otp` and `send.magic_link`:

```bash
neon neon-auth config webhook update \
  --project-id "$NEON_PROJECT_ID" --branch "$BRANCH" \
  --enabled true --url YOUR_WEBHOOK_URL --enabled-events user.created
```

Managed Better Auth then sends the codes and links of that branch through the sandbox SMTP server.
{% endstep %}

{% step %}
### Delete the branch when the pull request closes

A branch you create with `neon branches create` doesn't expire unless you pass `--expires-at`, and your [Neon plan](https://neon.com/docs/introduction/plans) limits the number of branches in a project. When a pull request closes, delete its branch in CI:

```bash
neon branches delete --project-id "$NEON_PROJECT_ID" "preview/pr-${PR_NUMBER}"
```

A run of the script that started before the pull request closed can create the branch again after this deletion. To prevent that, give the job that runs the script and the job that deletes the branch the same concurrency group. GitHub Actions then starts the deletion only after a running setup job finishes:

```yaml
concurrency:
  group: neon-preview-${{ github.event.pull_request.number }}
```

A concurrency group holds one waiting job, and a newer job cancels it. If a setup job that GitHub Actions queued late cancels the waiting deletion, the script finds the pull request closed and deletes the branch itself. It then exits with an error, so that the deployment and the test after it don't run for the closed pull request.
{% endstep %}
{% endstepper %}

### Test sign-in end to end

This test requests a sign-in code on a preview branch, reads the code from your sandbox with the Sandbox API, and signs in with it. The test address is new on every run, so Managed Better Auth creates a user for it, and the same test covers sign-up. That needs sign-up turned on for the branch. With sign-up off, Managed Better Auth reports the code as sent but sends no email for an unknown address, so set `TEST_EMAIL` to the address of a user that exists on the branch.

{% code title="sign-in-e2e.mjs" lineNumbers="true" %}
```javascript
// Signs up on a Neon preview branch with an email code, reads the code from
// Mailtrap Email Sandbox, and finishes sign-in.
const { NEON_AUTH_BASE_URL, APP_ORIGIN, MAILTRAP_API_TOKEN, MAILTRAP_SANDBOX_ID, TEST_EMAIL } = process.env;
const api = process.env.MAILTRAP_API_URL ?? "https://mailtrap.io";
const sandbox = `${api}/api/sandboxes/${MAILTRAP_SANDBOX_ID}`;
const mailtrapHeaders = { Authorization: `Bearer ${MAILTRAP_API_TOKEN}` };

async function auth(path, body) {
  const response = await fetch(`${NEON_AUTH_BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: APP_ORIGIN },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`${path}: ${response.status} ${await response.text()}`);
  return response.json();
}

// Calls the Sandbox API, and stops the test on an error such as a wrong token or a 429.
async function sandboxApi(path) {
  const response = await fetch(`${sandbox}${path}`, { headers: mailtrapHeaders });
  if (!response.ok) throw new Error(`Sandbox API: ${response.status} ${await response.text()}`);
  return response;
}

// The emails to TEST_EMAIL in the sandbox, newest first.
async function messages() {
  const response = await sandboxApi(`/messages?search=${encodeURIComponent(TEST_EMAIL)}`);
  return (await response.json()).filter((m) => m.to_email === TEST_EMAIL);
}

// Waits for a new sign-in code email, which has the subject "Your Sign-In Code - <app name>".
async function waitForCode(seen) {
  for (let attempt = 0; attempt < 20; attempt++) {
    for (const message of await messages()) {
      if (seen.includes(message.id) || !message.subject.includes("Sign-In Code")) continue;
      const text = await (await sandboxApi(`/messages/${message.id}/body.txt`)).text();
      const code = text.match(/\b\d{6}\b/)?.[0];
      if (code) return code;
    }
    await new Promise((resolve) => setTimeout(resolve, 3000));
  }
  throw new Error(`No code for ${TEST_EMAIL} arrived in the sandbox`);
}

const seen = (await messages()).map((message) => message.id);
await auth("/email-otp/send-verification-otp", { email: TEST_EMAIL, type: "sign-in" });
const code = await waitForCode(seen);
const session = await auth("/sign-in/email-otp", { email: TEST_EMAIL, otp: code });
console.log(`Signed in as ${session.user.email}`);
```
{% endcode %}

Run it with Node.js 20.19 or later, which the Neon CLI needs, after the script from the previous section. The first command uses `jq`, which GitHub-hosted runners include:

```bash
export NEON_AUTH_BASE_URL=$(neon neon-auth status --project-id "$NEON_PROJECT_ID" \
  --branch "preview/pr-${PR_NUMBER}" -o json | jq -r .base_url)
export APP_ORIGIN=https://app.yourdomain.com
export TEST_EMAIL=test+pr-${PR_NUMBER}-${GITHUB_RUN_ID}-${GITHUB_RUN_ATTEMPT}@yourdomain.com
node sign-in-e2e.mjs
```

The test prints `Signed in as test+pr-123-4567890123-1@yourdomain.com`. The code email appears in your sandbox, and nothing appears in Email Logs under **Live Sending**.

| Variable             | Value                                                                                                                               |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `NEON_AUTH_BASE_URL` | The Managed Better Auth URL of the preview branch                                                                                   |
| `APP_ORIGIN`         | A trusted domain of the branch, such as your production URL                                                                         |
| `TEST_EMAIL`         | An address that only this test run uses, from the pull request number and the run's ID and attempt. The email stays in the sandbox. |
| `MAILTRAP_API_URL`   | Optional. `https://eu.mailtrap.io` for an account in the EU region                                                                  |

Managed Better Auth rejects requests from origins that aren't [trusted domains](https://neon.com/docs/auth/guides/configure-domains) of the branch. A new branch copies the trusted domains of its parent, so your production URL works. To use the URL of your app's preview instead, add it to the branch first:

```bash
neon neon-auth domain add https://your-preview-url.example.com \
  --project-id "$NEON_PROJECT_ID" --branch "preview/pr-${PR_NUMBER}"
```

{% hint style="info" %}
The test reads the first six-digit number in the email, which is the code in Neon's default emails. The sandbox can hold emails from other branches and earlier runs. The run ID in `TEST_EMAIL` keeps them apart, and the test also notes the emails to `TEST_EMAIL` that are already there and waits for a new sign-in code email. If you reuse an address, such as the address of an existing user, a late email from an earlier run, or from a test that runs at the same time, can give the test the wrong code.

The sandbox rejects emails over your plan's [limit per 10 seconds](https://app.gitbook.com/s/S3xyr7ba7aGO19rc8dSK/email-sandbox/features-and-limits), and Managed Better Auth still reports the code as sent. The test then stops with `No code for ... arrived in the sandbox`. Also respect the [API rate limits](https://app.gitbook.com/s/bUK33X2o81D3048ultKu/rate-limits) if many tests share a sandbox.
{% endhint %}

### Learn more

For an overview of the ways to use Mailtrap with Neon, see [Neon](./). For more about the settings a new branch copies, see [Branching authentication](https://neon.com/docs/auth/branching-authentication) in the Neon docs. For more ways to test with the Sandbox API, see [Sandbox API integration](https://app.gitbook.com/s/S3xyr7ba7aGO19rc8dSK/email-sandbox/setup/sandbox-api-integration).
