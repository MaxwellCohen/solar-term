# solar-term

A Lakebed app showing the current Chinese solar term (节气) of the traditional lunisolar calendar, with descriptions of all twenty-four terms.

## Run locally

```sh
npx lakebed dev
```

Open the URL printed in the terminal (usually http://localhost:3000).

## Routes

- `/` — today's solar term with description and progress toward the next term
- `/terms` — all 24 terms grouped by season
- `/terms/:id` — detail for a single term

## Health check

```sh
curl http://localhost:3000/api/health
```

## Install on your phone (PWA)

After deploying (or while running `npx lakebed dev` on your LAN), open the app in Chrome or Safari:

- **Android (Chrome):** Menu → **Install app** or **Add to Home screen**
- **iPhone (Safari):** Share → **Add to Home Screen**

The app runs fullscreen with its own icon and caches pages for faster repeat visits.

## Deploy

```sh
npx lakebed deploy
```

Term start times are precomputed (2020–2036) from solar ecliptic longitude. Times are shown in China Standard Time (Asia/Shanghai).
