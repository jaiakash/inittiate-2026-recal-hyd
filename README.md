# RECAL Hyderabad — Official Website

Official website for the **RECAL Hyderabad chapter** (Regional Engineering College & NIT Trichy Alumni Association in Hyderabad).

Built with React + Vite.

## Project Structure

```
.
├── index.html              # Vite entry HTML
├── styles.css               # Design system & responsive layout
├── src/
│   ├── main.jsx              # React entry point
│   ├── App.jsx                # Root component / page composition
│   ├── data.js                 # Data store (attendees, office members, posters, event details)
│   └── components/              # Page sections (Attendees, Posters, OfficeMembers, etc.)
├── public/
│   └── images/                # Static images, copied as-is into the production build
├── assets/
│   └── form.xlsx              # RSVP form export — source of truth for attendee data
├── scripts/
│   └── sync_attendees.py       # Regenerates src/data.js's attendee list from form.xlsx
└── .github/workflows/deploy.yml # Builds and deploys to GitHub Pages on push
```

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

`assets/form.xlsx` (the RSVP Google Form export) is the source of truth for the "Who's Attending" section. Whenever it's updated with new or edited RSVPs, regenerate the site's data with:

```bash
python3 scripts/sync_attendees.py
```

Just re-run `python3 scripts/sync_attendees.py` after updating `assets/form.xlsx` — it's idempotent and preserves the office-bearer badges/roles/photos.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which installs dependencies, runs `npm run build`, and publishes `dist/` to GitHub Pages via GitHub Actions. In the repo's **Settings → Pages**, the source must be set to **GitHub Actions** (not "Deploy from a branch").
