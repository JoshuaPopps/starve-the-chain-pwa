# Starve the Chain — Competitor & Feature-Gap Research (Dec 13, 2026)

Constraints (hard): FREE for users, on-device only, no account, no server,
no paid APIs, no data collection. Anything needing those is OUT, however good.

## What we already have
28 guided opt-out steps (calls/prescreen/freezes, 11 brokers check-first,
DMAchoice/ANA, junk mail), Junk Mail tab + volume tracker, TCPA call logger
with auto-analysis, evidence report, demand-letter template, FTC/FCC links,
small-claims checklist, call script. localStorage only.

## The market (Dec 2026 prices)

### Data-broker removal services
| Service | Price | What they do | Features we lack |
|---|---|---|---|
| Optery | Free scan; Core $39/yr, Extended $149, Ultimate $249 | Automated removal 375–620+ sites, rescan ~30d | Free exposure scan; before/after **screenshots as proof**; custom removals (Ultimate) |
| Incogni | $95.88/yr Standard, $179.88 Unlimited | 420+ brokers, resubmit 30–60d | Exposure scanner, privacy score (Unlimited) |
| DeleteMe | $129/yr 1 person, $229/2, $329/4 | Human-assisted, 969 brokers claimed, quarterly Privacy Report, 40–60 custom requests | Human custom removals; family plans; quarterly report |
| Kanary | $250 Core / $500 Advanced | Risk-based: brokers + search + social + AI/chatbots, screenshots, monthly reports | Social/AI exposure monitoring; targeted-person focus |
| Privacy Bee | ~$8/mo Essentials, ~$16 Pro, ~$67 Signature | 1,300+ brokers, 185k custom-site catalog | Widest catalog; free scan |
| OneRep | $8.33/mo annual | 878 brokers, re-listing monitor | Non-public database coverage |
| EasyOptOuts | ~$20/yr | Cheapest automated | Price floor of category |
| Cloaked | $9.99/mo annual ($119.99/yr) | Removal 1,000+ sites + **unlimited email/phone aliases**, call screening, VPN, password manager, ID insurance | Masked identities (stop new leaks) |
| Aura | $12/mo annual Individual, $32 Family | Removal 425–525 sites + 3-bureau credit monitoring, dark-web alerts, AV, VPN, password manager, $1M ID insurance | Full identity bundle; child protection |
| IronVest | $39/yr Plus, $99 Ultimate | Masked email/phone, virtual cards, password manager | Virtual cards |
| Norton/LifeLock | bundle pricing | ID monitoring + insurance + AV | Insurance/monitoring bundle |

### Call blocking / screening
| Service | Price | Features we lack |
|---|---|---|
| Hiya | Free; Premium $24.99/yr | Caller ID, spam labels, **AI call screener**, AI voice/clone detection, number lookup |
| Truecaller | Free; Premium $74.99/yr | Global caller ID, AI assistant screening, call recording, profile-view alerts |
| RoboKiller | ~$39.99/yr | Audio fingerprinting, **Answer Bots** (waste scammer time), spam-text filter, exposure scan |
| Nomorobo | $19.99/yr Basic, $59.99 Max | 13.8M-number blocklist, screening, voicemail transcription, neighbor-spoof blocking |
| YouMail | Free tier; Plus ~$79.99/yr | Visual voicemail, "out of service" ghost greeting, scam-text protection, privacy scan |

### Legal / claims
| Service | Price | Features we lack |
|---|---|---|
| DoNotPay | ~$36/2mo + $10/mo AI chat | Robo Revenge: **burner virtual card trap** to identify robocaller, auto demand letters + court docs. FTC fined $193k Jan 2025, banned from "robot lawyer" claims — cautionary tale |
| LegalShield | subscription | Real attorney access |
| TCPA plaintiff firms | contingency | File/collect for you; need identifiable US defendant |

### Free/government
- **California DROP** (live Jan 1, 2026; brokers must process from Aug 1, 2026): one free request deletes from 590+ registered brokers — CA residents only. Huge: our CA users should do this FIRST.
- Google "Results about you" — free removal from Search.
- FTC/FCC complaint portals (already linked).
- 19 states have comprehensive privacy laws in effect (opt-out of sale); **Arizona has none** — AZ users rely on broker opt-outs + federal tools.
- CatalogChoice/DMAchoice (already in app). Rocket Money: subscription cancel (adjacent, bank-link required — OUT).

## Gap analysis — ranked adds that fit our constraints

### Tier A — add next (high impact, low effort, all on-device)
1. **State-rights router** — pick your state → CA gets DROP first, 19 privacy-law states get sale opt-out guidance + GPC, AZ/none states get honest "no state law, here's your path." Effort: S (data table + card). Biggest single win: DROP is better than any paid service for Californians.
2. **Google "Results about you" + search-engine removal steps** — free, high visibility. Effort: S.
3. **Broker recheck reminders + proof log** — quarterly recheck dates per broker (have renewal dates; add "still gone? screenshot" check-off + photo attach stored on-device). Mimics Optery proof screenshots, DIY. Effort: S–M (IndexedDB for images).
4. **Evidence attachments** — attach voicemail screenshots/photos to call-log entries; export bundle. Effort: M.
5. **Call-recording legality card by state** — AZ one-party; ~11 two-party states listed; "check before recording" warning in logger. Effort: S.
6. **Credit freeze tracker** — per-bureau status, PIN-storage warning (never store PINs in app), thaw checklist. Effort: S.
7. **Breach-check guidance** — HIBP + Google Password Checkup walkthrough, what to do per result. (No API key, link-out only.) Effort: S.
8. **Form-letter library** — broker deletion request, company DNC demand, junk-mail sender removal, deceased-relative removal, previous-resident. Effort: S–M.
9. **Household profiles** — multiple people on one device (two people), separate check-offs/logs. DeleteMe charges $229–329 for this. Effort: M.

### Tier B — worth it (medium effort or narrower audience)
10. **Import call log CSV / paste** — bulk-add from carrier export. Effort: M.
11. **Settlement tracker** — demand sent → response → paid; running total; 1099/tax note (>$600, SSN request warning from Privacy Rights Clearinghouse). Effort: S.
12. **Small-claims fee/limit lookup by state** — static table, verify yearly. Effort: M (data upkeep).
13. **Password manager + 2FA walkthrough** — free options (Bitwarden etc.), passkeys. Effort: S.
14. **Location-data opt-outs** — phone settings, app permissions, broker location sellers guidance. Effort: S–M.
15. **Smart TV / IoT privacy checklist** — ACR off, voice assistants. Effort: S.
16. **Child/teen privacy section** — school data, COPPA, child credit freeze. Effort: S.
17. **Deceased-relative removal flow** — letters + broker steps. Effort: S.
18. **Spanish i18n + accessibility pass** — big reach in AZ; effort L (translation upkeep). Do after core settles.
19. **Spam-text guidance** — forward to 7726, carrier filters, iOS/Android settings (we can't filter texts from a PWA). Effort: S.
20. **Masked-email guidance** — free alias options (Apple Hide My Email, Firefox Relay free tier, DuckDuckGo Email) walkthrough — Cloaked's killer feature, DIY version. Effort: S.

### OUT — violates constraints or legal risk
- Automated broker scanning/removal submission (server, accounts, impersonation/consent issues) — the paid services' core; we guide, user submits.
- Caller ID / spam database / call screening / Answer Bots (telephony + server + data collection).
- Masked phone numbers, virtual cards, burner-card robocaller trap (fintech + money + fraud risk).
- Credit/dark-web monitoring, ID insurance (paid data + underwriting).
- Filing claims or negotiating settlements for users (unauthorized practice of law; DoNotPay FTC lesson).
- Anonymized stats sharing (data collection — breaks the pitch).
- Subscription/bank linking (Rocket Money model).

## Positioning
Paid removal runs $39–500/yr; blockers $20–80/yr; bundles $120–384/yr.
Nobody free combines: guided opt-outs + junk mail + TCPA evidence + state
rights (incl. DROP) + proof/recheck tracking, on-device. That's the wedge:
"Incogni guides itself; we guide you — free, and your data never leaves
your phone."
