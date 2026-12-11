# Reckkless Clothing

A responsive, single-page brand and lead-generation website for Reckkless Clothing, a fashion label based in Serampore, Hooghly, West Bengal. The site introduces the brand, showcases fashion collections and sample products, and gives customers ways to enquire, request a callback, or start a WhatsApp conversation.

> **Before publishing:** the supplied phone/WhatsApp number, Gmail contact, Instagram profile, and store location link are configured. Replace the Facebook link, sample testimonials/statistics, and any remaining placeholder business details with verified information. Product names and image selections are showcase content, not a live inventory or ecommerce catalogue.

## Contents

- [Features](#features)
- [Technology and implementation](#technology-and-implementation)
- [Project structure](#project-structure)
- [Run locally](#run-locally)
- [Google Sheets lead capture setup](#google-sheets-lead-capture-setup)
- [Lead forms and current limitations](#lead-forms-and-current-limitations)
- [Business contact and social configuration](#business-contact-and-social-configuration)
- [Images and performance](#images-and-performance)
- [SEO](#seo)
- [Build, lint, and deployment](#build-lint-and-deployment)
- [Walkthrough recording](#walkthrough-recording)

## Features

- Premium dark fashion-brand styling with gold accents and responsive desktop/mobile layouts.
- Hero banner and brand story, location, brand statistics, six collection cards, and twelve sample product cards.
- Product and collection inquiry links with prefilled WhatsApp messages.
- Benefits, fashion gallery, six sample customer testimonials, and an Instagram-style image grid.
- Customer inquiry form with name, Indian mobile number, email, subject, inquiry type, and message.
- Quick callback form with name and mobile number.
- Client-side required-field, email, and Indian mobile-number validation; honeypot inputs; and a 30-second browser-side rate limit for the main inquiry form.
- Optional Google Apps Script endpoint for adding leads to Google Sheets and emailing the business owner.
- Floating WhatsApp shortcut, store location map, business hours, footer navigation, social links, favicon, Open Graph metadata, and `ClothingStore` structured data.

The site is a static React frontend. It does not include ecommerce checkout, product inventory, user accounts, a custom backend, or an admin dashboard.

## Technology and implementation

- **React 19** renders the single-page interface in `src/App.jsx`.
- **Vite 8** provides the development server and production build.
- **Tailwind CSS 4** is connected through `@tailwindcss/vite` and imported in `src/index.css`. The site’s component-specific layout and visual design is implemented in `src/App.css` using ordinary CSS.
- **React Icons** provides the Feather and WhatsApp icons.
- **Google Apps Script + Google Sheets** are an optional, no-traditional-backend lead store.
- Fashion photography is referenced from Unsplash URLs in a central configuration file.

The project began from Vite’s React scaffold. The starter screen was replaced with a single-page landing site, shared image configuration, responsive styling, SEO metadata, and the optional Apps Script lead endpoint. Forms, navigation, product inquiry links, responsive layouts, and the local production build were checked during development.

## Project structure

```text
.
├── google-apps-script/
│   └── Code.gs             # Google Apps Script web app for leads and email
├── public/
│   └── favicon.svg         # Reckkless favicon
├── src/
│   ├── config/
│   │   └── images.js       # Central Unsplash photo URL configuration
│   ├── App.jsx             # Page sections, sample content, links, and form logic
│   ├── App.css             # Component and responsive page styles
│   ├── index.css           # Tailwind import and global base styles
│   └── main.jsx            # React application entry point
├── .env.example            # Example Apps Script endpoint setting
├── index.html              # Page title, SEO metadata, and structured data
├── vite.config.js          # React and Tailwind Vite plugins
└── package.json            # Dependencies and npm scripts
```

## Run locally

Requirements: Node.js and npm versions supported by the installed Vite release.

```bash
npm install
npm run dev
```

Vite prints the local URL in the terminal (usually `http://localhost:5173`). If that port is in use, Vite may select another port.

The site can be viewed without a Google Apps Script URL, but lead submissions are **not stored** until the integration is configured. See [Lead forms and current limitations](#lead-forms-and-current-limitations).

## Google Sheets lead capture setup

The repository includes a Google Apps Script web app at [`google-apps-script/Code.gs`](./google-apps-script/Code.gs). It creates a `Leads` tab when needed, appends submitted data, and emails the owner.

### Configure the spreadsheet and script

1. Create a Google Sheet for Reckkless Clothing.
2. From the sheet, open **Extensions → Apps Script** so the script is bound to that spreadsheet.
3. Replace the contents of the Apps Script editor with `google-apps-script/Code.gs`.
4. In `Code.gs`, replace `OWNER_EMAIL` with the business email address that should receive notifications.
5. In Apps Script **Project Settings**, choose the correct time zone; the script uses it to write the date and time.
6. Save and choose **Deploy → New deployment → Web app**.
7. Set **Execute as** to the account that owns the spreadsheet and **Who has access** to **Anyone**. This makes the endpoint publicly callable; protect the sheet and owner account appropriately.
8. Authorize the requested Google Sheets and email permissions.
9. Deploy, then copy the web app URL ending in `/exec`.

### Configure the React app

Copy `.env.example` to `.env` in the project root and replace the example deployment URL:

```dotenv
VITE_GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

Restart Vite after changing environment variables:

```bash
npm run dev
```

For a deployed site, add the same environment variable to the hosting provider’s build environment and rebuild/redeploy. Vite exposes `VITE_*` values in browser code; the endpoint URL is not a secret.

### Sheet columns

The script creates a `Leads` sheet with these columns:

| Column | Contents |
| --- | --- |
| Date | Date in the Apps Script project time zone |
| Time | Time in the Apps Script project time zone |
| Name | Customer name |
| Mobile Number | Customer phone number |
| Email | Email address; blank for callback requests |
| Subject | Inquiry subject or `Callback Request` |
| Inquiry Type | Selected type or `Quick Callback` |
| Message | Customer message or callback note |
| Source | `Website` or honeypot marker |

Inquiry submissions and callback requests are appended to the same sheet. Both paths send an email notification to `OWNER_EMAIL`.

## Lead forms and current limitations

- The inquiry form uses native required fields and email input validation, plus a client-side check for a 10-digit Indian mobile number beginning with 6–9.
- A `website` honeypot input is included in both forms. The current Apps Script records a honeypot submission with a `HONEYPOT` source marker; it does **not** reject it.
- The main inquiry form applies a 30-second rate limit using `localStorage` in that browser. This is a convenience measure, not server-side abuse protection. The callback form does not currently have a rate limit.
- The frontend posts to Apps Script using `fetch` with `mode: 'no-cors'`. The browser cannot read the endpoint response in this mode. If an endpoint URL is configured, a resolved fetch is treated as success even though the app cannot verify that Apps Script appended the row or sent email.
- If `VITE_GOOGLE_APPS_SCRIPT_URL` is empty, the forms currently show their success messages without sending the data anywhere. Configure the endpoint before accepting real customer inquiries.
- For a production launch, add server-side input validation, meaningful server-side abuse controls, and an observable response path before relying on the form as a CRM.
- Do not collect sensitive information in these forms. Publish an appropriate privacy notice and explain how customer contact details are used and retained.

## Business contact and social configuration

Business contact links are configured in `src/App.jsx`:

- `PHONE`: `+918697483773`, used for telephone links and displayed in the contact sections.
- `WHATSAPP`: `918697483773`, used by all targeted WhatsApp links (international format, without `+` or spaces).
- `EMAIL`: `ClothingReckkles@gmail.com`, used by the contact and footer email links.
- `INSTAGRAM_URL`: `https://www.instagram.com/reckklessclothing/`, used by the header, Instagram showcase, and footer.
- `STORE_URL`: `https://share.google/k5d6C86trKYbiju99`, used for the store location link.
- `WHATSAPP_SHARE_URL`: opens WhatsApp Web with the store location link prefilled for sharing.
- The Facebook link still points to the generic platform homepage; replace it with the brand profile if available.
- Update store hours and visible location text if business details change. The map iframe searches for Reckkless Clothing in Serampore; the linked Google store location is the precise listing.

The telephone, email, Instagram profile, and store listing are also present in the JSON-LD structured data in `index.html`. The Apps Script notification recipient is set to `ClothingReckkles@gmail.com`; change it in `google-apps-script/Code.gs` only if notification routing should use a different address.

The collections, product names, testimonials, and stats are static display content in `src/App.jsx`. Update these with verified, current brand information; product cards currently open WhatsApp inquiries rather than a checkout flow.

## Images and performance

`src/config/images.js` centralizes the remote Unsplash image URLs used by the hero, about, collections, product cards, and gallery. Invalid photo IDs identified during browser checks have been replaced with verified image URLs. Most content images use `loading="lazy"`; the hero is loaded with high priority.

The image URLs require internet access and depend on the remote image service. Verify all images on the target network and replace any unavailable URLs before launch. The repository does not include downloaded copies of these photos.

## SEO

The document head in `index.html` currently includes:

- Page title and meta description for Reckkless Clothing in Serampore.
- Search terms including clothing/fashion store Serampore, T-shirt shop Hooghly, and West Bengal streetwear.
- Open Graph title, description, type, and image.
- `ClothingStore` JSON-LD structured data with Serampore/West Bengal business details.
- `public/favicon.svg`.

Before launch, use the verified brand contact information and a production-domain URL/image in the metadata. Add a canonical URL and social profile details once the production domain and official accounts are known.

## Build, lint, and deployment

Available npm scripts:

```bash
npm run dev       # Start the Vite development server
npm run build     # Create the production bundle in dist/
npm run preview   # Serve the production bundle locally
npm run lint      # Run Oxlint
```

The production output directory is `dist`. For Netlify or Vercel, use `npm run build` as the build command and `dist` as the publish/output directory. Configure `VITE_GOOGLE_APPS_SCRIPT_URL` in the host’s environment settings when lead capture is enabled.

Validation performed during development: `npm run lint` and `npm run build` completed successfully. A browser walkthrough verified the hero-to-collections interaction, six collection cards, twelve product cards, six testimonials, and the inquiry form. The site does not include automated unit or end-to-end test suites.

## Walkthrough recording

A 21-second Playwright browser walkthrough was recorded during development before the invalid photo IDs were replaced. The `.webm` and its Playwright script are stored in the Copilot session files, not in this repository or production bundle; the old recording may show those broken images.
