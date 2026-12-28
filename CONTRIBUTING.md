# Contributing to Xgo Space Mission Planner

Thanks for wanting to help! This project is owned by Joel Garland / Xgo.
Contributions are welcome — here's how to help, and what the rules are.

## Ownership and licence — please read first

- © 2026 Joel Garland / Xgo — All rights reserved.
- This project is **not** under a permissive open-source licence (no MIT / Apache / GPL).
  Do not copy, redistribute or use it commercially without permission.
- **By contributing, you agree your contribution is licensed to Joel Garland / Xgo
  under this project's licence**, and Joel / Xgo owns the combined work.
  You keep credit for your contribution (see "Credit" below) but you do not
  gain ownership of the project.
- **No payment is promised** for contributions. Do not contribute expecting
  payment, a share of sales, or a job. There is no real money involved in
  contributing here.

## Permission — nobody adds code without Joel's permission

**No code goes into this project without Joel's permission. No exceptions.**
Ask first, pull request only, and moelzy merges.

- **Ask first.** Open an issue and ask Joel (moelzy) before writing code,
  especially for a new feature. Work done without permission may be
  declined, even if it is good work.
- **No direct pushes.** Nobody except Joel pushes directly to `main` (or any
  protected branch). All changes must come in as a **pull request** from a fork
  or a feature branch.
- **Joel's approval is required.** Every pull request needs **at least one
  approval from Joel (@mrj101-dotcom)** before it can be merged. See
  `CODEOWNERS` — Joel is the code owner for every file (`* @mrj101-dotcom`),
  so GitHub requests his review on every pull request.
- **Joel merges only — moelzy merges.** Only Joel merges pull requests. Do
  not merge your own pull request, and do not ask someone else to merge it
  for you.
- **No force-push.** Never force-push to `main` or to a pull-request branch
  that is under review.
- **No deleting branches.** Do not delete `main` or anyone else's branch.
- **No bypassing.** Branch protection is turned on for `main` (see
  `BRANCH-PROTECTION.md`): it requires a pull request, requires 1 approval,
  requires review from the code owner, dismisses stale reviews, and does not
  allow bypassing — not even for admins. If you think you have found a way
  around it, report it instead of using it.

## Honest limits — a rule for this project

Xgo Space Mission Planner is an **educational toy**: not real flight
software, no real launch data, no real ephemerides or trajectories. Any
contribution must keep those honest limits clearly labelled in the app and
README. Do not add live tracking, real launch data, or claims that the toy
maths can plan or size a real spacecraft.

## How to help

Good contributions include:

- Bug fixes (with a clear description of the bug and how to reproduce it)
- Small improvements to the interface, text, or accessibility
- Tests for existing features
- Documentation fixes and clearer instructions
- New features — but please open an issue first to discuss a big feature
  before writing a lot of code, so work doesn't go to waste

## How to contribute

1. **Fork** this repository on GitHub.
2. Create a branch for your change, e.g. `fix/timeline-overlap`.
3. Make your change. Keep it focused — one change per pull request.
4. **Test it before submitting** (see "Testing" below).
5. Open a **pull request** against the `main` branch, describing:
   - what you changed and why
   - how you tested it
   - anything that still needs a decision
6. Be patient and kind in review. Changes may be edited, asked about, or
   declined. That is normal.

## Testing before you submit

- Run `node test.js` and make sure every test passes.
- Open `index.html` in a browser at phone size (about 375 px wide) and
  check nothing overlaps, nothing scrolls sideways, and every button works.
- Do not submit untested code.

## Code style

- Single self-contained `index.html`: no external scripts, styles, fonts or
  network calls. The app must keep working offline.
- Keep the left scrolling icon rail, phone-first layout and dark terminal
  style consistent with the rest of the Xgo catalogue.
- Plain, honest wording. If a number is illustrative, label it illustrative.

## Credit

Contributors are credited in the pull request and, where practical, in the
README. Credit does not transfer ownership of the project.

## Code of conduct

Be kind. See `CODE_OF_CONDUCT.md`.
