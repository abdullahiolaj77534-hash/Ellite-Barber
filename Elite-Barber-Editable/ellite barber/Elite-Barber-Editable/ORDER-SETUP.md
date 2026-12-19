# Elite Barber orders

## What works now

The booking page calculates an estimated service price, travel fee and total. The customer enters their name and phone number and can send the details to 09072789682 on WhatsApp.

The online inbox is optional and needs your own Formspree form. Until you connect it, the website uses WhatsApp and the customer must tap Send.

## Turn on the online inbox

1. Open https://formspree.io/ and create an account and a new form for Elite Barber.
2. Copy the form endpoint from its Integration tab. It looks like https://formspree.io/f/yourformid
3. Open assets/js/order-config.js in VS Code and paste that endpoint between the quotes.
4. Save the file and upload it with the updated contact.html, assets/js/script.js and assets/css/style.css to the matching locations in the Elite-Barber-Editable folder on GitHub.
5. Make a test booking on the live website. Check the Submissions tab in your Formspree dashboard to confirm it arrived.

The dashboard shows received orders on any device where you sign in. Formspree offers email notifications and plan-dependent exports. Check your plan for limits. The website never connects to Formspree until you enter the endpoint.

## Local order register

Open Elite-Barber-Order-Register.html on your laptop. Copy the full order message from WhatsApp, paste it into the register and select Save order. You can change its status and download a CSV or backup. The register stores entries in that browser on that device. Download backups regularly. It does not automatically receive orders.

## Publishing

The website files are inside the website ZIP. Extract the ZIP first. On GitHub, keep the root index.html redirect and update the files inside Elite-Barber-Editable. Keep any Google verification file already in the repository. The local order register is for your laptop and does not need to be uploaded.

Prices and distances are estimates. Confirm the final price and appointment with the customer.
