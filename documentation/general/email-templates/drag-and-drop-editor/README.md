# Drag & Drop Editor

With the Drag & Drop Editor, you build an email from blocks, without code. You drag blocks onto the email and change each one in the side panel.

### Editor layout

* **Content**&#x20;

The 12 blocks you drag onto the email.

<div align="left" data-with-frame="true"><figure><img src="../../../.gitbook/assets/Screenshot 2026-12-28 at 16.43.35.png" alt="" width="563"><figcaption></figcaption></figure></div>

* **Blocks**

Blank row layouts and the rows you saved.

<div align="left" data-with-frame="true"><figure><img src="../../../.gitbook/assets/Screenshot 2026-12-28 at 16.44.01.png" alt="" width="563"><figcaption></figcaption></figure></div>

* **Body**

Colors, width, font and preheader text for the whole email.

<div align="left" data-with-frame="true"><figure><img src="../../../.gitbook/assets/Screenshot 2026-12-28 at 16.44.07.png" alt="" width="563"><figcaption></figcaption></figure></div>

* **Images**

Search free stock photos. A photo you add goes to your **Uploads**.

<div align="left" data-with-frame="true"><figure><img src="../../../.gitbook/assets/Screenshot 2026-12-28 at 16.44.15.png" alt="" width="563"><figcaption></figcaption></figure></div>

* **Uploads**

Your image library, the same one the HTML Editor uses.

<div align="left" data-with-frame="true"><figure><img src="../../../.gitbook/assets/Screenshot 2026-12-28 at 16.44.50.png" alt="" width="563"><figcaption></figcaption></figure></div>

* **Audit**

The Audit tab lists images without alt text or an image URL, and buttons or menu items without a link. Open it before you send to catch images that won't render and links that go nowhere.

<div align="left" data-with-frame="true"><figure><img src="../../../.gitbook/assets/Screenshot 2026-12-28 at 16.17.42.png" alt="" width="563"><figcaption></figcaption></figure></div>

{% hint style="info" %}
**Audit doesn't check**: HTML support across email clients, spam score, or how your design looks in real clients or dark mode. For this, you'll have to either use [Sandbox](https://docs.mailtrap.io/email-sandbox/overview) or [Device Previews](https://docs.mailtrap.io/email-sandbox/testing/device-previews).
{% endhint %}

#### How to edit blocks <a href="#d1" id="d1"></a>

* To link a button, select it and set **Action** › **URL**.

<div align="left" data-with-frame="true"><figure><img src="../../../.gitbook/assets/Screenshot 2026-12-28 at 16.51.31.png" alt="" width="563"><figcaption></figcaption></figure></div>

* Every sample's footer already has an unsubscribe link and company information variables, like `{{company_info_name}}`.&#x20;

<div align="left" data-with-frame="true"><figure><img src="../../../.gitbook/assets/Screenshot 2026-12-28 at 16.54.04.png" alt="" width="563"><figcaption></figcaption></figure></div>

{% hint style="info" %}
When you send the template from your code, pass values for the company information variables or delete them.
{% endhint %}

* To add an unsubscribe link elsewhere, select a button, or select text and open **Insert/Edit Link**. Then pick **Special Links** › **Unsubscribe**.

<div align="left" data-with-frame="true"><figure><img src="../../../.gitbook/assets/Screenshot 2026-12-28 at 16.54.48.png" alt="" width="563"><figcaption></figcaption></figure></div>

* To add alt text, select an image and fill in **Alternate Text**. The **Audit** tab lists images without it.

<div align="left" data-with-frame="true"><figure><img src="../../../.gitbook/assets/Screenshot 2026-12-28 at 16.55.40.png" alt="" width="563"><figcaption></figcaption></figure></div>

* To insert a contact's name, open **Merge Tags** in the toolbar of a text block. Campaigns and automations fill it in. To send the template through the API, type your own variable instead, like `{{user_name}}`.

<div align="left" data-with-frame="true"><figure><img src="../../../.gitbook/assets/Screenshot 2026-12-28 at 16.56.13.png" alt="" width="563"><figcaption></figcaption></figure></div>

* To link your social profiles, replace each link in the **Social** block with your profile.&#x20;

<div align="left" data-with-frame="true"><figure><img src="../../../.gitbook/assets/Screenshot 2026-12-28 at 16.57.53.png" alt="" width="563"><figcaption></figcaption></figure></div>

* To hide a block on desktop or on phones, use its **Responsive Design** settings.

<div align="left" data-with-frame="true"><figure><img src="../../../.gitbook/assets/Screenshot 2026-12-28 at 16.58.15.png" alt="" width="563"><figcaption></figcaption></figure></div>

* To copy a block or row, select it and click **Duplicate** at the top of the side panel.

<div align="left" data-with-frame="true"><figure><img src="../../../.gitbook/assets/Screenshot 2026-12-28 at 16.58.31.png" alt="" width="563"><figcaption></figcaption></figure></div>
