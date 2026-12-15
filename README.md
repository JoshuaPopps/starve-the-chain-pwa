# Starve the Chain — Opt-Out, Junk Mail & TCPA Evidence
Standalone phone-first PWA.
FREE FOREVER for users: no paid tiers, no upsells, no donation jar in the app.
Only money anywhere: optional third-party services labeled as such
(DMAchoice $8/10 years to the ANA, listed last after free alternatives).

## What it does
- Start: 1-minute tour, state-rights router (51 states+DC: privacy law, GPC,
  recording consent, small-claims limit/fee), household profiles, due-soon reminders.
- Walkthrough: 33 guided steps in 5 tiers (calls/prescreen/freezes, 11 brokers
  check-first with screenshot proof log + quarterly recheck, mail/email lists,
  junk mail, state rights/search/accounts incl. California DROP, Google
  Results About You, GPC, breach check, password manager). EVERY step has a
  tappable "What is this?" panel: what/why/how/what-next/gotchas.
- Junk Mail: 12 free-first routes + mail-volume tracker (70-90% honest expectation).
- Call Log: TCPA analysis (robocall 227(b); registry-repeat 227(c); internal
  do-not-call repeats), exempt-calls explainer, estimate labeled a ceiling,
  evidence photos (IndexedDB, EXIF stripped by re-encode), CSV import.
- Tools: credit freeze tracker (5 bureaus), settlement tracker (+1099 warning),
  small-claims lookup by state, 8 form letters, 13 guides (passwords/2FA,
  breach, location, smart TV, child privacy, deceased, spam texts 7726,
  masked email, Google results, state rights, recording, settlement, court).
- Evidence: printable report, demand-letter builder, FTC/FCC links,
  JSON backup export/restore.
- Help: call script, 22-question FAQ, 32-term glossary; underlined jargon
  anywhere jumps to its glossary entry. Spanish UI chrome (content
  translation structured, in progress — app says so honestly).

## Privacy/security
No server, account, analytics, or network calls in app code (test-enforced).
localStorage + IndexedDB on-device only. No SSN/DOB/PIN storage anywhere.
Legal: information/templates only, not legal advice; user submits opt-outs
personally. Estimates are statutory ceilings; courts decide.

## Use
Open the GitHub Pages URL, or serve this folder with any static host.

SW cache starve-the-chain-v7. Tests: `node test.js` (205 assertions).

## Dec 13, 2026 — do-it-all improvements
- One-tap deep links to exact opt-out pages + copy name/phone for pasting (no cross-site prefill — that would leak data).
- Progress streaks; broker rechecks at 45 days, 90 days, then quarterly; opt-in on-device reminders when the app opens (no server = no background push, stated in-app).
- CSV import wizard: alias headers (date/phone/business…), preview, duplicate skipping, template download.
- Household polish: per-person progress bars, next step, switch/rename, household totals.
- One-tap evidence pack: single self-contained HTML (record, calls, flags, photos, demand letters, checklist) — print to PDF for court.
- Fuller Spanish: full UI chrome + tour; detailed guides still English, said honestly in-app.
- Arizona privacy tracker: static snapshot checked 2026-12-13 (no comprehensive law; SB 1815/SB 1790 died in committee), labeled not-live.

## Disclaimer

Independent project. Not affiliated with or endorsed by any company or agency named in the app. All trademarks belong to their owners. Not legal advice.
