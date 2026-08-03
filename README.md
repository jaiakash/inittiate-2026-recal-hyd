# RECAL Hyderabad — Official Website

Official website for the **RECAL Hyderabad chapter** (Regional Engineering College & NIT Trichy Alumni Association in Hyderabad).

Built with React + Vite.

## Project Structure

```text
.
├── index.html              # Vite entry HTML
├── styles.css               # Design system & responsive layout
├── src/
│   ├── main.jsx              # React entry point (mounts the router)
│   ├── App.jsx                # Route table + shared Header/Footer layout
│   ├── data.js                 # Data store (attendees, office members, posters, event details)
│   ├── pages/                   # One component per route
│   ├── components/               # Page sections (Attendees, Posters, OfficeMembers, etc.)
│   └── utils/asset.js             # Resolves image paths against the deployed base URL
├── public/
│   ├── images/                # Static images, copied as-is into the production build
│   └── 404.html                # GitHub Pages SPA routing fallback (see Routing below)
├── assets/
│   └── form.xlsx              # Offline snapshot of the RSVP sheet, used as a fallback
├── scripts/
│   └── sync_attendees.py       # Regenerates src/data.js's attendee list from the RSVP sheet
└── .github/workflows/
    ├── deploy.yml                # Builds and deploys to GitHub Pages on push
    └── sync-attendees.yml         # Daily cron: re-syncs attendees, commits if changed
```

## Routing

The site has three routes, handled client-side by React Router:

| Route | Page |
| --- | --- |
| `/` | Homepage — hero, about, mission, event, office members, and teasers linking to the two pages below |
| `/attendee` | Full attendee roster, fully expanded (no pagination), with search + batch filters |
| `/posters` | Full poster gallery as a grid, with the lightbox viewer |

Because these are client-side routes on static hosts, each host needs a way to serve `index.html` for a path that isn't a real file — otherwise deep links and refreshes 404:

- **Vercel** — `vercel.json` rewrites everything to `/index.html`. Real files (assets, images) still win, since Vercel checks the filesystem before applying rewrites.
- **GitHub Pages** — has no rewrite support at all, so `public/404.html` stands in: it re-encodes the requested path and redirects to `index.html`, and a small script in `index.html` restores the clean URL before the app mounts.

### Base path — important when adding a host

The two hosts serve the site from **different paths**, so the build's base path can't be hardcoded:

| Host | URL | Base |
| --- | --- | --- |
| Vercel | `https://inittiate-2026-recal-hyd.vercel.app/` | `/` |
| GitHub Pages | `https://jaiakash.github.io/recal-hyd-website/` | `/recal-hyd-website/` |

`vite.config.js` defaults the base to `/` (correct for Vercel and local dev) and reads an optional `VITE_BASE` override, which `.github/workflows/deploy.yml` sets to `/recal-hyd-website/` for the Pages build only.

If you add another host or rename the repo, set `VITE_BASE` in that host's build settings — don't hardcode it in `vite.config.js`. Getting this wrong makes the site load a **blank page**, because the JS/CSS 404 and the app never mounts. Image paths go through `src/utils/asset.js` so they follow the base automatically from any route depth.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Build

```bash
npm run build     # outputs to dist/
npm run preview   # serve the production build locally to sanity-check it
```

## Updating the attendee list

The "Who's Attending" section is generated from the RSVP Google Form's response sheet. `.github/workflows/sync-attendees.yml` runs this automatically once a day, so RSVPs normally show up on the site within 24 hours with no manual step.

To sync immediately (e.g. right before the event) or during local development:

```bash
python3 scripts/sync_attendees.py
```

The script fetches the live sheet directly; if it can't reach the network, it falls back to the `assets/form.xlsx` snapshot. Just re-run it whenever you want fresh data — it's idempotent and preserves the office-bearer badges/roles/photos. Column positions are resolved by matching header text, so it keeps working if the sheet owner adds or reorders columns.

> **`assets/form.xlsx` is a fallback only.** The live sheet is the source of truth, so this file does not need to be kept up to date — refresh it only if you want offline runs to produce current data. Note it is the *raw* form export and contains attendee emails, phone numbers and roll numbers, so it must stay out of anything published: it is deliberately **not** in `public/`, is not copied into `dist/`, and this repository is private. Keep all three of those true if you move it.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which installs dependencies, runs `npm run build`, and publishes `dist/` to GitHub Pages via GitHub Actions. In the repo's **Settings → Pages**, the source must be set to **GitHub Actions** (not "Deploy from a branch").

`.github/workflows/sync-attendees.yml` runs daily, and pushes a commit to `main` when the RSVP data changed — which in turn triggers the deploy workflow above, so the live site stays current automatically. It can also be triggered manually from the **Actions** tab (`Sync Attendees from RSVP Sheet` → **Run workflow**). This requires the repo's **Settings → Actions → General → Workflow permissions** to allow "Read and write permissions", otherwise the automated commit will fail to push.
