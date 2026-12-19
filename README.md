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

The form has one switch, at the top of `main.js`:

```js
var FORM_CONFIG = {
  endpoint: "",                      // empty = open the visitor's mail app
  method: "POST",
  contactEmail: "live@wh-ova.com",
  ...
};
```

- `endpoint: ""` — the enquiry opens the visitor's mail app addressed to `live@wh-ova.com`.
- `endpoint: "<url>"` — the form POSTs JSON (`name, company, email, phone, need, message, source`)
  to that URL. Use this when the Odoo endpoint is ready, e.g.
  `https://<odoo-host>/website/form/crm.lead`.

Nothing else changes when the endpoint is switched.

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
