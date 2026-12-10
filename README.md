# Softech Infocom Pvt. Ltd. — Website

React + Vite + Tailwind CSS v4 · React Router · Lucide icons

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Things to fill in before going live
1. **Company details** — `src/config/site.js`: the policy effective date is still a placeholder. Email, office addresses and the website URL are set there too.
2. **Contact form** — create a free access key at https://web3forms.com using the company email,
   then copy `.env.example` to `.env` and set `VITE_WEB3FORMS_KEY=...` (also add it as an env variable on your host).

## Where things live
| What | File |
|---|---|
| Page text (services, products, values…) | `src/data/content.js` |
| Legal pages text | `src/data/legal.js` |
| Pages | `src/pages/` |
| Header / footer / intro / cookie banner | `src/components/` |
| Logos, favicons, intro video | `public/brand`, `public/media` (regenerate with `node scripts/process-assets.mjs`) |
| Product screenshots | Originals in `samayo-showcase/`, `Hr-app/`, `nivora-design/` (kept on your computer only, not in the repository); web versions in `public/products` (regenerate with `node scripts/process-screenshots.mjs`) |
| Colours, fonts, type styles | `src/index.css` |

## Product screens
To change which screenshots appear, edit the `screens`, `phones` and `filmstrip` lists in `src/data/content.js`.
To add a new screenshot, put the PNG in the product folder, add it to `scripts/process-screenshots.mjs`, and run that script.
The third product is shown under the name **Nivora**; its name is set in `src/data/content.js`.

## Deploying
`dist/` is a static site. SPA routing fallbacks are included for Netlify (`public/_redirects`),
Vercel (`vercel.json`) and Apache / Hostinger / cPanel (`public/.htaccess`).
