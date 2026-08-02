# RECAL Hyderabad — Official Website

Official website for the **RECAL Hyderabad chapter** (Regional Engineering College & NIT Trichy Alumni Association in Hyderabad).

Built with React + Vite.

## Project Structure

```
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

Two things make this work on GitHub Pages, which serves only static files:

- **`public/404.html`** — GH Pages has no server-side rewrite, so a direct visit to `/attendee` would 404. It serves `404.html` instead, which re-encodes the path and redirects to `index.html`; a small script in `index.html` restores the clean URL before the app mounts. Without this, deep links and page refreshes break.
- **`base` in `vite.config.js`** — set to the project-pages subpath (`/recal-hyd-website/`) for builds, `/` in dev. If the repo is renamed, or the site moves to a custom domain or a user/org page, **update `GH_PAGES_BASE` in `vite.config.js`** (use `/` for a custom domain). Image paths go through `src/utils/asset.js` so they resolve correctly from any route depth.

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

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which installs dependencies, runs `npm run build`, and publishes `dist/` to GitHub Pages via GitHub Actions. In the repo's **Settings → Pages**, the source must be set to **GitHub Actions** (not "Deploy from a branch").

`.github/workflows/sync-attendees.yml` runs daily, and pushes a commit to `main` when the RSVP data changed — which in turn triggers the deploy workflow above, so the live site stays current automatically. It can also be triggered manually from the **Actions** tab (`Sync Attendees from RSVP Sheet` → **Run workflow**). This requires the repo's **Settings → Actions → General → Workflow permissions** to allow "Read and write permissions", otherwise the automated commit will fail to push.
