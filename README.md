# The Missing Piece MVP

The Missing Piece is a static MVP for a public mystery-investigation platform. The goal is to turn historical mysteries into structured case files, identify the specific evidence gaps keeping them unsolved, and give regular people a way to contribute leads, archive finds, and field research.

## What is included

- A mission-led landing page built around public investigation
- A structured intake schema with editorial statuses: `candidate`, `researching`, `published`, and `flagged`
- A 100-case starter intake with ratings for public interest, source trail, missing-piece clarity, actionability, and noise risk
- A curated 25-case research queue promoted out of the larger intake
- An approval-gated launch shortlist that stays unpublished until you decide which cases should go live
- Filterable case browsing for eras, regions, case types, accessibility, and editorial status
- A spotlight investigation panel that explains what evidence would actually justify promotion
- A lightweight lead-submission preview that models how community contributions could be captured

## Project structure

- `index.html` - main app shell
- `src/styles.css` - visual system and responsive layout
- `src/app.js` - filtering, case selection, launch ranking, and lead preview rendering
- `data/mysteries.js` - seeded mystery and launch-plan data

## Running locally

This MVP is dependency-free. Open `index.html` directly in a browser, or serve the folder with any static file server.

If your browser blocks module loading from `file://`, run a simple local server such as `python3 -m http.server 4173` and open the local address it prints.

## Deploying to Vercel

This project can be deployed as a static site with no build step.

### Before you deploy

1. Make sure the project works locally.
2. Keep `index.html` at the repo root.
3. Push the repo to GitHub so Vercel can import it.

### Vercel setup

1. Create or sign in to your Vercel account.
2. Click `Add New...` then `Project`.
3. Import the GitHub repository for this project.
4. When Vercel asks for framework settings, leave it as `Other`.
5. Leave the build command empty.
6. Leave the output directory empty.
7. Click `Deploy`.

### After deploy

1. Open the generated Vercel URL.
2. Test the homepage and one standalone case page such as `?case=gardner-heist`.
3. If you have a custom domain, add it in the project `Settings` under `Domains`.

### Quick smoke test

- Homepage loads
- Live launch cards render
- `Explore launch page` opens a standalone case page
- `Back to main site` returns to the homepage
- Submission preview still updates when you change the case and evidence gap

## Product direction

The bigger product behind this MVP likely needs four layers:

1. A case intake backend where every candidate can be scored, tagged, promoted, flagged, or held for approval.
2. A research backend where you store case summaries, source links, missing-piece definitions, verification notes, and investigator comments.
3. A public contribution system for submissions, voting, evidence review, and moderation.
4. A campaign layer for spotlight launches, challenge pages, media moments, and partnerships with historians, archivists, and local researchers.

## Suggested next steps

1. Move case data into a database with source citations, confidence scores, approval state, and moderation fields.
2. Add source records so each case can point to newspapers, archives, catalogs, legal records, and academic material separately.
3. Add accounts, saved investigations, and a review queue for public submissions.
4. Build a source model that separates primary evidence from theories and speculation.
5. Create a review flow where you can approve 5 to 10 launch cases from the shortlist.
6. Add map views, archive checklists, and task assignments so investigations feel actionable.
