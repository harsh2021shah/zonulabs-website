# ZonuLabs website

The public website for ZonuLabs. It is a static site (HTML, Tailwind CSS and a little JavaScript) hosted on GitHub Pages at [labs.societalpro.com](https://labs.societalpro.com).

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Home page: projects, what we build, FAQ |
| `contact.html` | Contact and support form |
| `404.html` | Shown by GitHub Pages for missing pages |
| `assets/js/config.js` | Calendly link and Web3Forms key |
| `assets/js/main.js` | Menu, scroll reveal and form sending |
| `src/tailwind.css` | Source styles; edit this one |
| `assets/css/style.css` | Compiled styles; do not edit by hand |
| `tailwind.config.js` | Colors, fonts and breakpoints |
| `CNAME` | Custom domain for GitHub Pages |

The header and footer are repeated in all three HTML files. Change them in each one.

## Run it locally

You need Node.js.

```sh
npm install
npm run dev     # rebuilds the CSS as you edit
npm start       # serves the site (run in a second terminal)
```

Before you commit, run `npm run build` and commit the updated `assets/css/style.css`. GitHub Pages does not build it for you.

## Settings

Both settings are in `assets/js/config.js`:

- `calendlyUrl`: where the "Talk to us" buttons go. While it is empty, they open the contact page.
- `web3formsKey`: the access key from [web3forms.com](https://web3forms.com). While it is empty, the form tells visitors that their message was not sent.

This repository is public. A Web3Forms access key is meant to be visible in the browser, but never commit passwords, private API keys or `.env` files.

## Publish

1. Push to the `main` branch on GitHub.
2. In the repository, open **Settings > Pages** and choose **Deploy from a branch**, `main`, `/ (root)`.
3. At your DNS provider, add a `CNAME` record for `labs` that points to `<github-username>.github.io`.
4. When the DNS check passes, turn on **Enforce HTTPS**.

## Brand

- Purple: `#5636C7`. On black: `#A98BFF`. Background: `#EFEAE3`.
- Headings: DM Sans Bold. Body text: Inter.

## To do

Before launch:

- [x] Add the Web3Forms key
- [ ] Send a test message through the live form
- [x] Add the Calendly link

Later:

- [ ] Move to zonulabs.com: replace `labs.societalpro.com` in `CNAME`, `robots.txt`, `sitemap.xml`, and the `canonical` and `og:` tags in `index.html` and `contact.html`
- [ ] Update project status labels as each one launches (project list, status section and FAQ in `index.html`)
- [ ] Add a CrazeeMart description, screenshot and link
- [ ] Update the BuildWithout link when it gets its own domain
- [ ] Replace the placeholder logo in `assets/img/favicon.svg` if a final one is designed
- [ ] Add pages from the theme if they are needed: About, Team, Services, Blog, Project details, Testimonials
- [ ] Add a privacy policy

## Theme

The design is based on the Azzle theme by Mthemeus. The original theme files are licensed, so they stay in a local `azzle-template/` folder that Git ignores.
