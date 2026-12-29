# HTML Editor

The **HTML Editor** is where you write or paste your own HTML to build a custom email.

Use it when you already have your email's HTML, or want to write the code yourself. A live preview shows the result as you type.

### How to create an HTML email <a href="#d0" id="d0"></a>

* Create a template, or start designing a campaign or an automation email.
* Pick HTML Editor, and either click **Start from scratch** or **choose one of the available templates** (Welcome Email or Reset Password).

<div align="left" data-with-frame="true"><figure><img src="../../../.gitbook/assets/Screenshot 2026-12-28 at 14.01.03.png" alt="" width="563"><figcaption></figcaption></figure></div>

* You can then edit the HTML or Text content, depending on the emails you want to send.
  * **Note**: The editor supports Find and Replace options, and you can use Cmd+F or Win+F as a hotkey to reveal a quick search bar.

<div align="left" data-with-frame="true"><figure><img src="../../../.gitbook/assets/Screenshot 2026-12-28 at 14.05.52.png" alt="" width="563"><figcaption></figcaption></figure></div>

{% hint style="info" %}
If the email is too complex to preview, or some externally hosted elements are blocked, the **Preview** says: "This email may not be displayed in full."
{% endhint %}

### Test Data

Code Editor automatically parses your template and shows all the variables found. The Test Data tab helps you preview the object variables.

<div align="left" data-with-frame="true"><figure><img src="../../../.gitbook/assets/SCR-20260915-tnfj.png" alt="" width="563"><figcaption></figcaption></figure></div>

By default, as a value, we put a variable name and add the "Test\_" prefix.

For more information, read our dedicated [Test Data article](test-data.md).

### Troubleshooting

If your template has an error, Handlebars cannot render it. You'll see an error message in the Preview tab, and the RAW code with an error will be highlighted in the Editor.

<div align="left" data-with-frame="true"><figure><img src="../../../.gitbook/assets/SCR-20260915-tmpw.png" alt="" width="563"><figcaption></figcaption></figure></div>

You can't save a template with errors, either. Remember that we don't validate HTML.
