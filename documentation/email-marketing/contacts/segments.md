---
description: Create dynamic contact groups that automatically update based on criteria
---

# Segments

Segments are dynamic groups of contacts that automatically update based on criteria you define. Unlike static lists, segments continuously evaluate your contacts and adjust membership as contact properties change.

**P.S.** There is no limit to how many Segments each Mailtrap account can have.

{% hint style="info" %}
**Understanding Segments vs. Lists**

* **Segments**: Automatically update based on rules and conditions
* **Lists**: Manually managed, static groups

Example: A segment for "Active Users" automatically adds contacts who opened emails in the last 30 days and removes those who haven't.
{% endhint %}

## Why use Segments?

{% tabs %}
{% tab title="Automation" %}
**Self-maintaining groups**

* No manual updates needed
* Always current membership
* Reduces human error
* Saves time on list management
{% endtab %}

{% tab title="Precision Targeting" %}
**Complex criteria combinations**

* Multiple conditions (AND/OR)
* Behavioral targeting
* Demographic filtering
* Engagement-based grouping
{% endtab %}

{% tab title="Real-time Updates" %}
**Always accurate**

* Instant membership changes
* Reflects latest data
* No stale information
* Perfect for time-sensitive campaigns
{% endtab %}

{% tab title="Scalability" %}
**Grows with your database**

* Handles any contact volume
* Consistent rules application
* No performance degradation
* Efficient processing
{% endtab %}
{% endtabs %}

## Creating Segments

{% @arcade/embed url="https://app.arcade.software/share/257jmj935CGBvmDsZDy9" flowId="257jmj935CGBvmDsZDy9" %}

{% stepper %}
{% step %}
**Navigate to Segments**

Go to **Contacts** → **Segments** in your dashboard.
{% endstep %}

{% step %}
**Click Create Segment**

Select **Create Segment** to start building your dynamic group.
{% endstep %}

{% step %}
**Name Your Segment**

Provide a descriptive name that clearly indicates the segment's purpose.

Example: "High-Value Customers - Last 90 Days"
{% endstep %}

{% step %}
**Define Conditions**

Set up rules using:

* Contact fields
* Engagement metrics
* List membership
* Custom properties

Use AND/OR logic to combine multiple conditions.
{% endstep %}

{% step %}
**Preview Results**

Review the contacts that match your criteria before saving.
{% endstep %}

{% step %}
**Save and Activate**

Save your segment to start using it in campaigns.

You can also list, create, update and delete segments with the Mailtrap API, and list the contacts of a segment with `GET /api/contacts?segment_id=<id>`. Use it to build segments from your own code, or let an AI agent manage them through the Mailtrap MCP server.

Note that a segment stores its conditions, not a list of contacts. The API returns the contacts that match at the moment you ask. To get only the contacts a campaign would reach, add `&status=subscribed`.

See the [Contact Segments API reference](https://docs.mailtrap.io/developers/email-marketing/contacts/contact-segments) for the condition format, operators and examples.
{% endstep %}
{% endstepper %}
