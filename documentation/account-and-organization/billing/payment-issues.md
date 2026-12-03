---
title: Payment issues
description: >-
  Troubleshoot common payment issues with Mailtrap billing. Learn how to fix
  zip/postal code errors and CAPTCHA token problems when adding payment methods.
---

# Payment issues

If your payment fails, please first check the validity of your credit card details and available funds. In case it still fails, you can usually fix it in one of the following ways:

* [Retry a failed payment](payment-issues.md#retry-a-failed-payment)
* [Pay an outstanding balance](payment-issues.md#pay-an-outstanding-balance)
* [Zip/postal code error](payment-issues.md#zip-postal-code-error)
* [No valid CAPTCHA token](payment-issues.md#no-valid-captcha-token)

{% hint style="info" %}
If you tried everything above and the issue still persists, please contact your bank.
{% endhint %}

### Retry a failed payment

If a payment fails, for example because your card expired or had insufficient funds, you don't have to wait for the next automatic attempt.

1. Update your payment method if needed.
2. Go to [**Billing Overview**](https://mailtrap.io/organization/settings/billing/dashboard).
3. Click **Retry Payment**.

<figure><img src="../../.gitbook/assets/1-retry-payment.png" alt=""><figcaption></figcaption></figure>

### Pay an outstanding balance

If your account has an unpaid balance, you can pay it at any time from **Billing Overview**. You don't need to renew your subscription or buy a new plan to do it.

<figure><img src="../../.gitbook/assets/2-outstanding-balance-and-next-payment copy (1).png" alt=""><figcaption></figcaption></figure>

If an overage payment fails, you can't use any more overage until you pay the outstanding balance. You can still send emails within your plan's monthly limit.

The outstanding balance stays on **Billing Overview** until you pay it. You can pay it there at any time. You don't need to renew your subscription or buy a new plan to do it.

### Zip/postal code error

While you add a payment method, our billing system sends the payment request to your bank where the card was issued. The zip/postal code error occurs when your bank sends data back to our billing processor.

In most cases, customers try to use their home or office postal code. This error can occur when the credit card is registered to a different postal code. In other cases, a customer has moved to another place and enters the new postal code, but the bank still links the old code to the credit card.

### No valid CAPTCHA token

This is a rare error that may be caused by JavaScript blocked by a browser extension. Please try using a different browser or using incognito mode.
