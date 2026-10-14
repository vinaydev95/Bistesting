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

## Contact form activation

All contact forms send to `jsrcompliance@gmail.com` through FormSubmit. After deployment, submit one test enquiry from the live website. FormSubmit sends an activation email to that inbox. Open the email and confirm the form; until then, it holds submissions. Check spam if the email is missing. Then submit a second test enquiry and confirm it arrives.

FormSubmit instructions: https://formsubmit.co/help

The contact email is configured in `app/lib/submitContact.js`. If the email address changes, update that file and repeat activation. FormSubmit is a third-party service and processes the information visitors enter in the forms.
