# Bistesting / JSR Compliance

This Next.js site builds as static files. It is live at
https://jsrcompliance.in and https://www.jsrcompliance.in. The domain is
registered with Hostinger, and the public deployment is at
https://jsr-compliance.sunsetsloth16.chatgpt.site.

## Build locally

```sh
npm install
npm run build
```

If Turbopack cannot bind to a port in a restricted environment, use
`npm run build -- --webpack`. The generated `out` directory is the deployable
site; it does not need a Node.js server.

## Deployment

The published Site serves the static `out` build. After changing source files,
build again and publish a new Site version. The local `.site-publish` directory
is an ignored deployment checkout containing a copy of the current export.
Domain DNS is managed in Hostinger under **Domains → jsrcompliance.in → DNS /
Nameservers**. Keep existing email records when changing website records.

## Add products covered by a service

The Services pages load newly added products from the public GitHub file
`content/covered-products.json` when a visitor opens a service page. The
existing product lists remain in the page code. The editable additions appear
in an **Additional products covered** table below the service details.

After this source change is pushed to `vinaydev95/Bistesting`, the repository
owner can install the Pages CMS GitHub app at https://app.pagescms.org and open
the **Products Covered** form defined in `.pages.yml`. Add a product, select its
certification service, enter its name and official source URL, then save.
Standard/reference, effective date, and notes are optional. Turn off **Show on
website** to hide an entry. Pages CMS saves to GitHub; the current Sites-hosted
website reads the public file on each page load, so product edits do not need a
new Site deployment. GitHub write access is required to save edits.

## Contact form activation

All contact forms send to `jsrcompliance@gmail.com` through FormSubmit. After deployment, submit one test enquiry from the live website. FormSubmit sends an activation email to that inbox. Open the email and confirm the form; until then, it holds submissions. Check spam if the email is missing. Then submit a second test enquiry and confirm it arrives.

FormSubmit instructions: https://formsubmit.co/help

The contact email is configured in `app/lib/submitContact.js`. If the email address changes, update that file and repeat activation. FormSubmit is a third-party service and processes the information visitors enter in the forms.
