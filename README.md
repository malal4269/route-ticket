![Route Ticket: lawn care pricing, quoting and scheduling on your phone](readme-banner.png)

# Route Ticket

**Lawn care. Made simple.**

An offline-first web app for pricing backyard mowing jobs, quoting customers, scheduling work, and keeping books for taxes. Built for a solo operator with a push mower.

It runs entirely in the browser with no backend, no accounts, and no network dependency after first load. Installed to a phone's home screen, it behaves like a native app and works in a yard with no signal.

![How Route Ticket works: price, quote, schedule and book; a 1,100 sq ft backyard priced at $99 from real time and costs; difficulty factors that multiply; the minimum charge; and a schedule that flags jobs you can't drive between in time](readme-how-it-works.png)

---

## What it does

**Prices jobs from real costs, not guesswork.** Most pricing tools multiply square footage by a rate. This one builds the price from the actual time a job takes and the actual money it consumes — vehicle fuel, mower fuel, trimmer fuel and line, equipment wear, and disposal — then adds labor at a target hourly rate plus a business margin.

**Generates customer-facing quotes.** Itemized by service with labor hours shown, with a named point of contact for the job, exported as a PDF or copied as text. Quote numbers advance on their own and are never reused, and a job keeps its quote's number when it is scheduled or logged. Internal cost breakdown never appears on the customer's copy.

**Schedules work and catches conflicts.** Because the app already knows how long each job takes and how far you have to drive, it can tell you not just when two jobs overlap, but when there is not enough time to physically get between them.

**Tracks income and deductible costs.** Gross revenue, costs broken out by category, net profit, hours worked, real dollars per hour, and a tax set-aside estimate. Exports to Excel for a tax preparer.

---

## The pricing model

```
difficulty  = access × obstacles × grass_height
time        = (base_minutes × size_scale × difficulty)
              + setup/teardown + round-trip travel

hard costs  = vehicle fuel + mower fuel + trimmer fuel
              + trimmer line + equipment wear + disposal

price       = (labor + hard_costs) × (1 + margin)
              + surcharges + fees − discounts
price       = max(price, minimum_charge)

reported    = profit per job, real $ per hour
```

Equipment burn rates are based on published figures — roughly 0.5 gal/hr for a 21" push mower and 0.25 gal/hr for a commercial string trimmer — and are intended to be tuned against actual fuel tracking.

Two design decisions worth noting. Difficulty factors **multiply** rather than add, because a tight gate on a sloped yard with tall grass compounds; it does not stack linearly. And a **minimum charge floor** overrides the computed price, because a small job still burns a full round trip.

---

## Architecture

A single self-contained HTML file. All markup, styles, and logic in one place, with no build step and no framework.

| Concern | Approach |
|---|---|
| Storage | `localStorage`, versioned JSON keys |
| PDF | jsPDF, drawn programmatically |
| Excel | SpreadsheetML XML written directly, no library |
| Offline | Service worker, cache-first with background refresh |
| Install | Web app manifest, standalone display |
| Quote numbers | Next number saved on the device, never below the highest job on record |

Data never leaves the device. There is no server to breach and no account to compromise. The tradeoff is that backups are the user's responsibility, which the app handles with a JSON export and a reminder when one is overdue.

---

## Screens

![Four Route Ticket screens: Home with today's jobs as route tickets, the $99 price breakdown, a customer quote with a point of contact, and a schedule flagging two jobs 10 minutes short on travel](readme-screens.png)

*Screens show demo jobs and names.*

- **Home** — the day at a glance, with the week ahead
- **Calculator** — a three-step wizard: property, services, price
- **Schedule** — day and week views with travel-aware conflict detection
- **Jobs** — completed work, financial rollups, exports

Business-level settings — hourly rate, margin, fuel price, vehicle economy, standard fees, units — live in a full-screen settings sheet and load into every new job automatically, so each job only requires the handful of inputs that actually change.

---

## Running it

Open `index.html` in any browser. That is the whole requirement.

To install it on a phone as a proper app, see **[SETUP.md](SETUP.md)** for the full walkthrough.

---

## Status

In active use and under development. Verified with a headless test harness covering pricing behavior, cost reconciliation, quote line-item arithmetic, unit conversion, conflict detection edge cases, state transitions, and exports.

---

## License

Copyright (c) 2026 malal4269. All rights reserved.

The source is public so the app can be hosted and the work can be seen. It is not licensed for reuse. See [LICENSE](LICENSE).
