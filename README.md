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
| GitHub Pages | `https://jaiakash.github.io/inittiate-2026-recal-hyd/` | `/inittiate-2026-recal-hyd/` |

`vite.config.js` defaults the base to `/` (correct for Vercel and local dev) and reads an optional `VITE_BASE` override, which `.github/workflows/deploy.yml` sets to `/inittiate-2026-recal-hyd/` for the Pages build only.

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

The "Who's Attending" section is generated from the RSVP Google Form's response sheet by `.github/workflows/sync-attendees.yml`, which runs on three triggers:

| Trigger | When | Latency |
| --- | --- | --- |
| `repository_dispatch` | Each form submission, via Apps Script (see below) | ~1–2 min |
| `schedule` | Daily at 03:00 UTC (~08:30 IST) | safety net |
| `workflow_dispatch` | **Actions** tab → *Sync Attendees from RSVP Sheet* → **Run workflow** | on demand |

The sync commits `src/data.js` only when the data actually changed. That commit redeploys Vercel (via its own webhook) and GitHub Pages (via the `workflow_run` trigger in `deploy.yml`).

To sync immediately (e.g. right before the event) or during local development:

```bash
python3 scripts/sync_attendees.py
```

The script fetches the live sheet directly; if it can't reach the network, it falls back to the `assets/form.xlsx` snapshot. Just re-run it whenever you want fresh data — it's idempotent and preserves the office-bearer badges/roles/photos. Column positions are resolved by matching header text, so it keeps working if the sheet owner adds or reorders columns.

> **`assets/form.xlsx` is a fallback only.** The live sheet is the source of truth, so this file does not need to be kept up to date — refresh it only if you want offline runs to produce current data. Note it is the *raw* form export and contains attendee emails, phone numbers and roll numbers, so it must stay out of anything published: it is deliberately **not** in `public/`, is not copied into `dist/`, and this repository is private. Keep all three of those true if you move it.

### Instant sync on form submission

The Google side is configured once, by hand. Source of the script lives at
[`scripts/apps-script/notify-github.gs`](scripts/apps-script/notify-github.gs) for version control — Apps Script does not read it from the repo.

**1. Create the token.** GitHub → *Settings* → *Developer settings* → *Personal access tokens* → **Fine-grained tokens** → *Generate new token*:

- **Resource owner:** `jaiakash`
- **Repository access:** *Only select repositories* → `inittiate-2026-recal-hyd`
- **Repository permissions:** **Contents → Read and write** (this is what the dispatch endpoint requires; no other permission is needed)
- **Expiration:** the longest you're comfortable with — note the date, see the caveat below

**2. Add it to the sheet's script.** Open the RSVP response sheet → *Extensions* → *Apps Script*. Paste in `notify-github.gs`, then *Project Settings* → *Script Properties* → add `GITHUB_TOKEN` = the token. Keep it here, never in the script body.

**3. Authorize and test.** Run `testDispatch` once from the editor. Google will prompt for permission to make external requests, and will warn that the app is unverified — *Advanced* → *Go to project* is expected for your own script. A successful run logs `Dispatched "rsvp-submitted"` and kicks off a real (harmless) sync.

**4. Add the trigger.** *Triggers* → *Add Trigger* → function `onRsvpSubmit`, event source **From spreadsheet**, event type **On form submit**. It must be this installable trigger — a plain `onFormSubmit(e)` simple trigger is not permitted to make external network calls.

> **The token expires, and that failure is silent.** When it lapses, dispatches start returning 401 and new RSVPs quietly go back to appearing once a day instead of within minutes — the site never breaks, so nobody notices. Set a calendar reminder for the expiry date. To check health at any time, open the sheet's Apps Script *Executions* log: failures are recorded there with GitHub's status code.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which installs dependencies, runs `npm run build`, and publishes `dist/` to GitHub Pages via GitHub Actions. In the repo's **Settings → Pages**, the source must be set to **GitHub Actions** (not "Deploy from a branch").

`.github/workflows/sync-attendees.yml` runs daily, and pushes a commit to `main` when the RSVP data changed — which in turn triggers the deploy workflow above, so the live site stays current automatically. It can also be triggered manually from the **Actions** tab (`Sync Attendees from RSVP Sheet` → **Run workflow**). This requires the repo's **Settings → Actions → General → Workflow permissions** to allow "Read and write permissions", otherwise the automated commit will fail to push.
