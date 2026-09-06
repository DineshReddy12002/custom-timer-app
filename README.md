# Custom Duration Timer

**▶ [Open live app](https://custom-timer-app-psi.vercel.app)** · **[GitHub repo](https://github.com/DineshReddy12002/custom-timer-app)**

A client-side countdown web app built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**. Set timers from seconds to years (and beyond) with calendar-accurate date math, presets, persistence, and a mobile-ready architecture.

| Link | URL |
|------|-----|
| **Live demo** | https://custom-timer-app-psi.vercel.app |
| **Source code** | https://github.com/DineshReddy12002/custom-timer-app |

## Features

- **Event name** — Label any countdown (e.g. "Birthday", "Exam") — saved with timer, presets, and history
- **Flexible input** — Years, months, weeks, days, hours, minutes, seconds (all optional)
- **Human-readable total** — e.g. `2 years, 3 months, 5 days` plus total seconds
- **Countdown display** — `YY:MM:DD HH:MM:SS` with elapsed time and progress bar
- **Controls** — Start, pause, resume, reset
- **Keyboard shortcuts** — `Space` start/pause, `R` reset
- **Persistence** — Timer state survives page refresh via `localStorage`
- **Presets** — 3 recent durations + unlimited named custom presets
- **History** — Last 10 completed timers
- **Alerts** — Sound + modal when the timer completes
- **Milestones** — Toast at 25%, 50%, 75%
- **Dark mode** — Toggle with preference saved
- **Minimize** — Floating bar while the timer keeps running
- **Responsive** — Mobile, tablet, and desktop layouts

## GitHub

The project is committed locally on branch `main`. To publish to GitHub:

### 1. Log in (one time)

```bash
gh auth login
```

Choose **GitHub.com** → **HTTPS** → **Login with a web browser**, then paste the code shown in the terminal.

### 2. Create the repo and push

```bash
cd custom-timer-app
gh repo create custom-timer-app --public --source=. --remote=origin --push
```

If you already created an empty repo on GitHub, use:

```bash
git remote set-url origin https://github.com/Dinesh12001/custom-timer-app.git
git push -u origin main
```

Confirm your username at [github.com/settings/profile](https://github.com/settings/profile) if push fails.

### 3. Optional — GitHub Pages

Repo **Settings → Pages → Source: GitHub Actions**. The workflow in `.github/workflows/deploy.yml` deploys to:

`https://Dinesh12001.github.io/custom-timer-app/`

## Quick Start

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Share online (public link)

`localhost` only works on your computer. To share with others, deploy to the internet (free).

### Option A — Vercel (recommended, ~2 minutes)

Gives you a public link like **`https://custom-timer-app-psi.vercel.app`** (HTTPS, works on phones).

```bash
npm run deploy
```

The first time, your browser opens to log in (free Vercel account with GitHub/email). After that, you get a **Production** URL to copy and share.

**Custom domain (e.g. `www.mytimer.com`):** buy a domain from [Namecheap](https://www.namecheap.com), [Cloudflare](https://www.cloudflare.com/products/registrar/), or Google Domains, then in the [Vercel dashboard](https://vercel.com/dashboard) → your project → **Settings → Domains** → add your domain. Vercel shows the DNS records to paste at your registrar.

### Option B — GitHub Pages

1. Create a repo on GitHub named `custom-timer-app`
2. Push this project to `main`
3. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**
4. Your site will be at `https://YOUR_USERNAME.github.io/custom-timer-app/`

### Production build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/     # UI (TimerInput, TimerDisplay, PresetsPanel, …)
├── hooks/          # useTimer, usePresets, useDarkMode, useKeyboardShortcuts
├── types/          # Shared TypeScript interfaces
└── utils/          # Time math, localStorage, audio
```

Logic is separated from UI so the same hooks and utilities can be reused in **React Native** or **Flutter** (via a thin platform adapter for storage and audio).

## Testing Scenarios

| Scenario | Steps |
|----------|--------|
| **1 day timer** | Set `Days: 1`, click Start, verify countdown |
| **5 year timer** | Set `Years: 5`, Start — confirm calendar-accurate end date |
| **Pause / resume** | Start → Pause → Resume — remaining time should continue correctly |
| **Page refresh** | Start a timer, refresh the page — timer should resume |
| **Presets** | Start a timer, check Recent; save a custom preset and reload it |
| **Alerts** | Set `Seconds: 5`, wait — hear chime and see completion modal |
| **Dark mode** | Toggle moon/sun icon |
| **Minimize** | Start timer → Minimize → floating bar shows remaining time |

## Time Calculation Notes

Durations use the JavaScript `Date` API for calendar arithmetic (month lengths, leap years). The countdown breakdown (`YY:MM:DD HH:MM:SS`) is computed as a calendar difference between “now” and the end instant, not fixed 30-day months.

## Tech Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 4
- No backend — all client-side

## License

MIT
