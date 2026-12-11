---
hidden: true
---

# Data Regions

Mailtrap offers European data residency. To register an account in Mailtrap's European infrastructure, click here. ⬇️

<a href="https://eu.mailtrap.io/register/signup" class="button primary">Sign up for a Mailtrap EU account</a>

To learn more about how we handle data in the EU region, see:

* [Privacy Policy – EU Data Region Privacy Addendum](https://mailtrap.io/privacy/#Mailtrap-EU-Data-Region-Privacy-Addendum)
* [Terms of Service – EU Data Region Terms of Service Addendum](https://mailtrap.io/terms/#Mailtrap-EU-Data-Region-Terms-of-Service-Addendum)
* [Data Processing Addendum (DPA)](https://mailtrap.io/dpa/)

Data is not shared between the global and the European Mailtrap infrastructure, and at the moment there is no feature to transfer data from one to the other. If you want to move from global to EU, you need to register a new account in the EU region.

### Choosing your region

The sign-up and login pages have a Data region switch (Global/EU).

* **Sign-up:** EU is preselected if you're visiting from an EU country. Otherwise, Global is preselected.

{% hint style="info" %}
You can always change the selection yourself. But, just make sure to check it before you sign up since the region can't be changed after the account is created.
{% endhint %}

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/Screenshot 2026-12-11 at 20.45.58.png" alt=""><figcaption></figcaption></figure></div>

* **Login**: Global is preselected until you choose EU. After that, your last choice is remembered.

<div align="left" data-with-frame="true"><figure><img src="../.gitbook/assets/Screenshot 2026-12-11 at 21.03.33.png" alt=""><figcaption></figcaption></figure></div>

{% hint style="info" %}
If you get "Invalid email address or password" when logging in to your EU account, make sure EU is selected.
{% endhint %}

### Important: URLs differ between global and EU

**Each region has its own set of hosts**. This applies to email sending, API endpoints, and the app itself.

**Your account only works with the URLs of its own region**. If your account is registered in the global infrastructure and you send requests to EU URLs (or the other way around), those requests will fail. For example, a global API token sent to an EU host is rejected as an incorrect token.

| **What**                                            | **Global**                    | **EU**                           |
| --------------------------------------------------- | ----------------------------- | -------------------------------- |
| **App (log in, dashboard)**                         | `https://mailtrap.io`         | `https://eu.mailtrap.io`         |
| **Email API – transactional**                       | `send.api.mailtrap.io`        | `send.api.eu.mailtrap.io`        |
| **Email API – bulk**                                | `bulk.api.mailtrap.io`        | `bulk.api.eu.mailtrap.io`        |
| **SMTP – transactional**                            | `live.smtp.mailtrap.io`       | `live.smtp.eu.mailtrap.io`       |
| **SMTP – bulk**                                     | `bulk.smtp.mailtrap.io`       | `bulk.smtp.eu.mailtrap.io`       |
| **Email Sandbox API**                               | `sandbox.api.mailtrap.io`     | `sandbox.api.eu.mailtrap.io`     |
| **Email Sandbox SMTP**                              | `sandbox.smtp.mailtrap.io`    | `sandbox.smtp.eu.mailtrap.io`    |
| **Email Sandbox POP3**                              | `pop3.mailtrap.io`            | `pop3.eu.mailtrap.io`            |
| **General API (accounts, domains, contacts, etc.)** | `https://mailtrap.io/api/...` | `https://eu.mailtrap.io/api/...` |

The DNS records for verifying a sending domain are also different in the EU region.&#x20;

### SDKs

EU support for the official Mailtrap SDKs is **coming soon**.&#x20;

#### Single Sign-On (SSO)

SSO works the same way in the EU region. Set it up in your EU account by following the [SSO guide](https://docs.mailtrap.io/account-and-organization/management/sso).

### Not available in the EU region

* Mailtrap Community&#x20;
* Salesforce integration
* Heroku add-on
* Logging in with Office 365 (use Google, GitHub, or email and password)
