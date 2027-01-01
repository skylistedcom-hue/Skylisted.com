# Your agency website

The website is the folder `site`. Everything in it goes online. The other folders are only for making changes later.

## 1. Put in your details
Open `site/js/config.js` in Notepad. Change the words between the quotes and save.

- `agencyName`: your agency name. It changes everywhere: logo, page titles, footer.
- `email`: your email address. It appears in the footer, and the form can use it.
- `bookingUrl`: your Calendly or Google booking link, if you have one. Every "Book a free call" button then opens it directly. If you leave it empty, the buttons open the booking page with the form.
- `formEndpoint`: a form address from a service such as Formspree. Requests then reach you without the visitor opening an email app. This is the best choice.
- `address`: your business address, shown in the footer. You can leave it empty.
- `siteUrl`: your web address. It is empty for now. **On launch day, once skylisted.com is yours, this is the one line to change:** `siteUrl: "https://skylisted.com"`. Then do step 4 once, so Google and link previews get the address too.

If email, booking link and form address are all empty, the form tells the visitor that it is not connected yet. Fill in at least one before you show the site to anyone.

## 2. Put it online
Netlify: open https://app.netlify.com/drop and drag the `site` folder onto the page.
Vercel: make a new project and upload the `site` folder. Choose "Other" as the type. There is nothing to build.

After any change, upload the folder again.

## 3. Before you share the link
- Fill in the booking form yourself and check that the request reaches you.
- Open the site on your phone and on your computer. They show two different designs from the same address.

## 4. For Google and link previews (optional, needs Node.js)
Fill in `agencyName` and `siteUrl`, then run `node bake.mjs` in this folder. It writes your name and address into the pages, `sitemap.xml` and `robots.txt`. Then upload `site` again.

## For a developer
Page text and styles are in `build/src`, the phone home page is in `phone`. Run `npm install` once in `build`, then `node build.mjs`. It writes the `site` folder again. Edit `site/js/config.js` and `site/js/site.js` directly.
