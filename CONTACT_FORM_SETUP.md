# Contact form

The contact form is a HubSpot form in a dialog on the home page. HubSpot owns the fields, validation, submission and notifications. The site has no backend and no `<form>` code for enquiries.

## How it works

1. The visitor clicks **Send Message** in the contact section of `index.html`.
2. `js/script.js` opens the `#contact-dialog` dialog and loads the HubSpot embed script. Before this click, the page does not load the form.
3. The dialog shows "Loading contact form…" until HubSpot reports that the form is ready.
4. If the script fails or the form is not ready after 15 seconds, the dialog shows the email address `inf@t-nua.studio` instead.

## Settings

| Setting | Value | Location |
| --- | --- | --- |
| Portal ID | `146755814` | `js/script.js` |
| Region | `eu1` | `js/script.js` |
| Form ID | `10e6f99d-19ac-4544-900b-5d2edc31ce70` | `HUBSPOT_FORM_ID` in `js/script.js` |
| Embed script | `https://js-eu1.hsforms.net/forms/embed/146755814.js` | `HUBSPOT_SCRIPT_SRC` in `js/script.js` |

## Common changes

- **Fields, texts, notifications or recipients:** edit the form in HubSpot. The site needs no change.
- **Another form:** replace `HUBSPOT_FORM_ID` in `js/script.js`.
- **Fallback email address:** edit the `data-contact-error` text in `index.html`.
- **New personal data in the form:** update `privacy.html` and [PRIVACY_COMPLIANCE.md](PRIVACY_COMPLIANCE.md).

## Check after a change

1. Open the home page through a local server.
2. Open the form and check that it loads and that the dialog closes with the button and with Escape.
3. Block `js-eu1.hsforms.net` in DevTools, reload and open the form. The fallback email address must appear.
4. Send a test enquiry and confirm that it arrives in HubSpot.
