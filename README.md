# OVA LIVE — landing page

Single-page site for OVA LIVE (live entertainment & artist production).
Served by GitHub Pages from this repository (branch `main`, folder `/`).

## Files

| File | What it is |
|---|---|
| `index.html` | The page: hero, what we do, work, contact form |
| `style.css` | All styling. Brand: black / white / red only |
| `main.js` | Header state, scroll reveals, number count-up, contact form |
| `hero.webp`, `work-1..4.webp` | Photos from @ova.eg |
| `logo-badge.png` | Favicon / social image |
| `oswald.woff2`, `montserrat.woff2` | Oswald (headings) + Montserrat (body), self-hosted |

## Contact form

Every enquiry is captured. The form POSTs to a Google Apps Script web app that
appends a row to the sheet **OVA LIVE — Website Leads** (in saaied.a.darwish@gmail.com's
Drive) and emails the enquiry to live@wh-ova.com. The row is written even if the
email fails, so no enquiry is lost.

The endpoint lives in one place, at the top of `main.js`:

```js
var FORM_CONFIG = {
  endpoint: "https://script.google.com/macros/s/.../exec",
  method: "POST",
  contactEmail: "live@wh-ova.com",
  ...
};
```

The request is sent as `text/plain` with `mode: 'no-cors'`, because Apps Script
does not answer CORS preflights. With `endpoint: ""` the form falls back to
opening the visitor's mail app addressed to live@wh-ova.com.

### Moving to Odoo later

Set `endpoint` to the Odoo route (e.g. `https://<odoo-host>/website/form/crm.lead`)
and drop `mode: 'no-cors'` with the `text/plain` header, so the request goes as
JSON again. Nothing else changes.

## Local preview

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

## Deploying

Commit to `main`. GitHub Pages rebuilds automatically (about a minute).

The site is served on the custom domain `live.wh-ova.com`: the `CNAME` file in this repo
holds the domain, and the DNS record at the registrar points `live` to `saaied.github.io`.
Keep both in place, or the custom domain stops resolving.
