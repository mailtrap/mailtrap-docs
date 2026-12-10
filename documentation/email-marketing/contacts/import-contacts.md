---
description: Import contacts via CSV, API, or third-party integrations
---

# Import contacts

Import your contacts into Mailtrap using CSV files, API integration, or third-party tools. This guide walks you through each method step by step.

## Before You Begin

{% hint style="warning" %}
**Preparation Checklist:** Before uploading contacts, ensure you have:

1. Created all necessary custom fields
2. Cleaned your contact list (removed duplicates, invalid emails)
3. Obtained explicit consent from all recipients
4. Prepared your data in the correct format
{% endhint %}

## Import Methods Overview

{% tabs %}
{% tab title="CSV Upload" %}
**Best for:**

* One-time migrations
* Periodic bulk updates
* Offline contact management

**Pros:**

* Simple and straightforward
* No technical knowledge required
* Visual field mapping

**File requirements:**

* UTF-8 encoding
* Comma-separated values
* Header row with field names
{% endtab %}

{% tab title="API Integration" %}
**Best for:**

* Real-time synchronization
* Automated workflows
* Dynamic contact updates

**Pros:**

* Automatic updates
* No manual intervention
* Programmatic control

**Requirements:**

* API key
* Development resources
* Integration setup
{% endtab %}

{% tab title="Third-party Tools" %}
**Best for:**

* Connecting existing tools
* No-code automation
* Multi-platform workflows

**Available integrations:**

* Zapier
* Make.com
* n8n

**Setup:**

* Connect accounts
* Configure triggers
* Map fields
{% endtab %}
{% endtabs %}

## CSV Upload Process

{% @arcade/embed url="https://app.arcade.software/share/up0dMWs7d0C6KmGeMvsu" flowId="up0dMWs7d0C6KmGeMvsu" %}

{% stepper %}
{% step %}
**Prepare Your CSV File**

**Download the Template**

Navigate to **Contacts** and click **Import Contacts**.

Download our CSV template by clicking **Download CSV Template**.

**Format Your Data**

Structure your CSV with:

* **Email column** (required)
* **Custom field columns** matching your created fields
* **One contact per row**

{% code title="contacts.csv" %}
```csv
email,first_name,last_name,company,signup_date
john@example.com,John,Doe,Acme Corp,2024-01-15
jane@example.com,Jane,Smith,Tech Inc,2024-01-20
```
{% endcode %}
{% endstep %}

{% step %}
**Upload Your File**

Click **Browse files** or drag and drop your CSV file into the upload area.

Click **Import File** to proceed.
{% endstep %}

{% step %}
**Map Your Fields**

Assign CSV columns to your Mailtrap fields:

* Match column headers to custom fields
* Preview data mapping
* Verify field assignments

Click **Confirm Mapping** when ready.

{% hint style="info" %}
**Mapping Tips**

* Field names are case-insensitive
* Unmapped columns will be ignored
* Email field is automatically mapped if column is named "email"
{% endhint %}
{% endstep %}

{% step %}
**Assign to Lists**

Choose which lists should include these contacts:

**Add to Existing Lists**

Select one or more lists from the dropdown and click **Continue**.

**Create New List**

Click **Create New List**, enter a name, and click **Create**.

{% hint style="success" %}
**Multiple Lists** You can add contacts to multiple lists simultaneously for better segmentation.
{% endhint %}
{% endstep %}

{% step %}
**Confirm Consent**

Check the consent verification box to confirm you have permission to email these contacts.

{% hint style="danger" %}
**Legal Requirement** You cannot proceed without confirming consent. Ensure you have explicit permission from all contacts before importing.
{% endhint %}

Click **Confirm Import** to complete the process.
{% endstep %}

{% step %}
**Import Confirmation**

You'll receive a success notification once the import is complete.

Your contacts are now available under **Contacts** and in their assigned **Lists**.
{% endstep %}
{% endstepper %}

## API Import

### Quick Start

{% hint style="info" %}
Mailtrap has two regions: Global and EU. If your account is in the EU, use the hosts listed in EU Data Residency.
{% endhint %}

**Global**:

{% tabs %}
{% tab title="cURL" %}
{% code title="Add a single contact" expandable="true" %}
```bash
curl -X POST https://mailtrap.io/api/contacts \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "contact": {
      "email": "user@example.com",
      "fields": {
        "first_name": "John",
        "last_name": "Doe"
      },
      "list_ids": [1, 2]
    }
  }'
```
{% endcode %}
{% endtab %}

{% tab title="Node.js" %}
{% code title="Add multiple contacts" expandable="true" %}
```javascript
const contacts = [
  {
    email: "user1@example.com",
    fields: { first_name: "John", company: "Acme Corp" },
    list_ids_included: [1]
  },
  {
    email: "user2@example.com",
    fields: { first_name: "Jane", company: "Tech Inc" },
    list_ids_included: [1]
  }
];

await fetch("https://mailtrap.io/api/contacts/imports", {
  method: "POST",
  headers: {
    "Authorization": "Bearer YOUR_API_KEY",
    "Content-Type": "application/json"
  },
  body: JSON.stringify({ contacts })
});
```
{% endcode %}
{% endtab %}

{% tab title="Python" %}
{% code title="Update contact" expandable="true" %}
```python
import requests
from urllib.parse import quote

email = "user@example.com"

contact_data = {
    "contact": {
        "email": email,
        "fields": {
            "first_name": "John",
            "last_name": "Updated",
            "last_activity": "2024-01-20"
        }
    }
}

response = requests.patch(
    f"https://mailtrap.io/api/contacts/{quote(email)}",
    headers={"Authorization": "Bearer YOUR_API_KEY"},
    json=contact_data
)
```
{% endcode %}
{% endtab %}
{% endtabs %}

**EU**:

{% tabs %}
{% tab title="cURL" %}
{% code title="Add a single contact" expandable="true" %}
```bash
curl -X POST https://eu.mailtrap.io/api/contacts \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "contact": {
      "email": "user@example.com",
      "fields": {
        "first_name": "John",
        "last_name": "Doe"
      },
      "list_ids": [1, 2]
    }
  }'
```
{% endcode %}
{% endtab %}

{% tab title="Node.js" %}
{% code title="Add multiple contacts" expandable="true" %}
```javascript
const contacts = [
  {
    email: "user1@example.com",
    fields: { first_name: "John", company: "Acme Corp" },
    list_ids_included: [1]
  },
  {
    email: "user2@example.com",
    fields: { first_name: "Jane", company: "Tech Inc" },
    list_ids_included: [1]
  }
];

await fetch("https://eu.mailtrap.io/api/contacts/imports", {
  method: "POST",
  headers: {
    "Authorization": "Bearer YOUR_API_KEY",
    "Content-Type": "application/json"
  },
  body: JSON.stringify({ contacts })
});
```
{% endcode %}
{% endtab %}

{% tab title="Python" %}
{% code title="Update contacts" expandable="true" %}
```python
import requests
from urllib.parse import quote

email = "user@example.com"

contact_data = {
    "contact": {
        "email": email,
        "fields": {
            "first_name": "John",
            "last_name": "Updated",
            "last_activity": "2024-01-20"
        }
    }
}

response = requests.patch(
    f"https://eu.mailtrap.io/api/contacts/{quote(email)}",
    headers={"Authorization": "Bearer YOUR_API_KEY"},
    json=contact_data
)
```
{% endcode %}
{% endtab %}
{% endtabs %}

For complete API documentation, see [Contacts API Reference](https://docs.mailtrap.io/api-docs/email-marketing/contacts).

## Third-party Integrations

### Zapier Integration

{% stepper %}
{% step %}
**Connect Mailtrap**

Add Mailtrap as an action in your Zap.
{% endstep %}

{% step %}
**Configure Trigger**

Set up your trigger app (CRM, form, spreadsheet).
{% endstep %}

{% step %}
**Map Fields**

Match trigger data to Mailtrap contact fields.
{% endstep %}

{% step %}
**Test & Activate**

Run a test and activate your Zap.
{% endstep %}
{% endstepper %}

### Make.com Scenario

Create automated workflows that sync contacts from multiple sources:

{% code title="Example Scenario" %}
```json
{
  "trigger": "New form submission",
  "actions": [
    {
      "app": "Mailtrap",
      "action": "Create/Update Contact",
      "fields": {
        "email": "{{form.email}}",
        "first_name": "{{form.name}}",
        "source": "Website Form"
      }
    }
  ]
}
```
{% endcode %}

## Import Best Practices

{% hint style="success" %}
**Data Quality Guidelines**

1. **Validate emails**: Remove invalid or malformed addresses
2. **Remove duplicates**: Clean your list before importing
3. **Standardize formats**: Use consistent date and text formats
4. **Test small batches**: Import a test batch first
5. **Monitor bounces**: Track delivery after first campaign
{% endhint %}

## Handling Import Errors

## Import Limits

{% hint style="info" %}
**Upload Specifications**

* **File size**: Up to 10MB per CSV
* **Contacts per import**: Up to 50,000
* **Import frequency**: No limit
* **Processing time**: 1-5 minutes for large files
{% endhint %}
