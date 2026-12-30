# Xgo Space Mission Planner v1000.0

An **educational toy** for learning how space missions are planned: mission
timelines, why launch windows exist, the rocket equation (delta-v), and the
phases every mission goes through — in a phone-first dark terminal you can
open in any browser. No account, no network calls, works offline.

**Subscription: A$20/month (when sold as part of the Xgo catalogue).
This build is a **local preview before live** — nothing is published yet.

## Honest limits — read first

- This is an **educational toy only**. It is **not real flight software**.
- It contains **no real launch data**: no real ephemerides, no real
  trajectories, no real vehicle performance, no live tracking, no weather.
- Every date, launch window and number is **illustrative and made up for
  learning**. Preset delta-v budgets are round, textbook-style teaching
  figures; real budgets depend on the vehicle, trajectory, losses and
  margins.
- The delta-v calculator is single-stage toy maths (no gravity/drag losses,
  no reserves). **Never use it to size a real vehicle or propellant load.**
- Nothing here can be used to plan, fly or operate a real spacecraft. Real
  missions are planned by trained teams with verified data and safety review.

## What it does

- **Home** — name your pretend mission, pick a destination learning preset
  (low Earth orbit, Moon, Mars, asteroid, custom) and a pretend launch date.
- **Mission timeline** — preset milestones from T-30 days to T+120 days,
  dated from your launch date. Add and delete your own milestones.
- **Launch windows (educational)** — explains alignment, energy and repeat
  cycles, plus a toy window finder that repeats a made-up cycle. Clearly
  labelled: not a real ephemeris, not real launch windows.
- **Delta-v toy calculator** — the rocket equation
  `Δv = Isp × g0 × ln(m0 / mf)` with illustrative engine presets, mass ratio,
  propellant mass/fraction, a target check, and the inverse calculation
  (wet mass needed for a target Δv).
- **Mission phases checklist** — 19 steps across Design, Build & test,
  Launch, Cruise, and Arrival & wrap-up, with a progress score.
- **Export JSON** — download or copy your whole pretend plan as JSON,
  disclaimer included, so nobody mistakes it for a real flight plan.

## Privacy

Local/offline-first: your plan is saved only in your browser's
`localStorage` on your device. Data stays on this device unless you export
it yourself. The page makes no network calls and loads no external files.

## Run it

Open `index.html` in a browser. That's it — one self-contained file.

## Test it

```sh
node test.js
```

100+ checks: file set, licence and permission rules, honest-limits wording,
no-network safety, rail/pages, and the pure maths (rocket equation, toy
windows, timeline sorting, checklist scoring, JSON export shape).

## New specifications v1000.0

- Version **v1000.0** shown in the app, this README and the export JSON.
- Left scrolling icon rail (Home, Timeline, Windows, Delta-v, Phases,
  Export, Help), phone-first dark terminal, `aria-current` on the active
  rail button, visible focus, reduced-motion and print styles, no
  sideways scrolling.
- Local/offline-first privacy note in-app; data stays on this device.
- Guide picture (`guide.png`) and promo video (`promo.mp4`) to be added
  inside the package before going live, so people can see what it does.
- Realistic 3D animation (spec v1000.0): 3D pop-out rail buttons and an
  animated stylised rocket-launch / Earth–Moon trajectory hero (canvas,
  no external assets) with pinch, wheel, +/− and reset zoom, drag pan,
  smooth motion, ~30fps cap and reduced-motion static frame. It is a
  stylised simulation only — still no real launch data.
- Permission rules: ask first, pull request only, at least one approval
  from moelzy, and **moelzy merges**. All Rights Reserved (see `LICENSE`).

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app (single file, offline) |
| `README.md` | This file |
| `LICENSE` | All Rights Reserved — Joel Garland / Xgo |
| `CODEOWNERS` | Joel owns and must approve every change |
| `CONTRIBUTING.md` | Ask-first / PR-only / moelzy-merges rules |
| `BRANCH-PROTECTION.md` | How Joel turns branch protection on |
| `CODE_OF_CONDUCT.md` | Be kind |
| `test.js` | Node test suite (`node test.js`) |

Also included in this package: `.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `CHANGELOG.md` · `PRIVACY.md` · `SECURITY.md` · `SUPPORT.md` · `icon.webp` — support, privacy, security, licence and GitHub permission files where shown. Ask first / pull request only / only moelzy merges; never send passwords, card details or codes.

## Licence and permission

© 2026 Joel Garland / Xgo — **All Rights Reserved**. This project is not
under a permissive open-source licence (no MIT / Apache / GPL). Do not copy,
redistribute or use it commercially without permission. Nobody adds code
without asking first: contributions come by pull request only, need
moelzy's approval, and moelzy merges. See `CONTRIBUTING.md`.


## Style + picture guide
- Big transparent 3D realistic icon (`icon.webp`, AI-generated illustration) behind the title writing, spacey 3D icon buttons, smaller clearer font.
- Labelled SVG picture diagram in Guide/Help: Pick destination → Check window → Plan delta-v → Fly phases.

**Live demo:** https://xgo-dotcom.github.io/Xgo-Space-Mission-Planner/  
**Repo:** https://github.com/xgo-dotcom/Xgo-Space-Mission-Planner

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.


## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Space Mission Planner uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: An educational toy for learning how space missions are planned: mission timelines, why launch windows….
