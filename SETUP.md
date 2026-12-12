# Route Ticket — Setup Guide

Getting the app onto your phone as a real installed app. One-time setup, roughly 15 minutes.

Everything here is free. No account to create inside the app, no server, no subscription.

---

## What's in this folder

| File | Purpose |
|---|---|
| `index.html` | The entire app — calculator, quotes, schedule, job log |
| `manifest.json` | Tells the phone the app's name, icon, and to launch full screen |
| `service-worker.js` | Caches the app so it runs with no signal |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Home screen icons |
| `apple-touch-icon.png` | Home screen icon for iPhone |

All of these must sit together in the same folder, at the top level of the repository. The app will not install correctly if any are missing or nested in a subfolder.

---

## Step 1 — Publish to GitHub Pages

Your phone will not install a web app from a downloaded file. It needs an `https://` address. GitHub Pages provides one free and permanently.

### Create the repository

1. Sign in at **github.com**
2. Click **+** (top right) → **New repository**
3. **Repository name:** `route-ticket`
4. Set visibility to **Public** — GitHub Pages requires this on a free account
5. Check **Add a README file**
6. Click **Create repository**

### Upload the files

1. In the repository, click **Add file** → **Upload files**
2. Select all seven files listed in the table above — the files themselves, not the folder containing them
3. Scroll down and click **Commit changes**

If your browser will not let you select multiple files at once, upload them in batches and repeat. What matters is that all seven end up in the repository root, alongside the README.

### Enable Pages

1. Click **Settings** in the repository (not your account settings)
2. In the left sidebar, click **Pages**
3. Under **Source**, select **Deploy from a branch**
4. Set branch to **main** and folder to **/ (root)**, then click **Save**
5. Wait two to three minutes, then reload the page

Your URL appears at the top of that Pages screen, in the form:

```
https://<your-username>.github.io/route-ticket/
```

A 404 during the first couple of minutes is normal — the site has not finished building. Keep the trailing slash when you open it.

---

## Step 2 — Install it on your phone

### Android (Chrome)

1. Open your Pages URL in **Chrome**
2. Tap the **⋮** menu, top right
3. Tap **Install app**, or **Add to Home screen** if that is what appears
4. Confirm

### iPhone (Safari only)

1. Open the URL in **Safari** — Chrome on iOS cannot do this
2. Tap the **Share** button at the bottom
3. Scroll down and tap **Add to Home Screen**
4. Name it and tap **Add**

Launch it from the new icon. It should open full screen with no address bar. If an address bar is visible, you created a bookmark rather than an installed app — delete the icon and repeat the steps.

### Confirm it works offline

Turn on airplane mode and open the app. It should load normally. That confirms the service worker cached it correctly, which is what makes it usable in a yard with no signal.

---

## Step 3 — Set your defaults

Open the menu (top left) and work through Settings once:

- **Your Business** — business name, phone, worker name. These appear on customer quotes.
- **Rates & Targets** — target pay rate, business margin, minimum charge
- **Vehicle & Fuel** — gas price, truck MPG, typical drive time
- **Standard Fees** — overgrowth surcharge, pet waste fee, repeat customer discount
- **Units & Display** — yard size unit, workday start and end hours

These load into every new job automatically. You only set them once, and you only revisit them when something actually changes, like fuel prices.

---

## How it works day to day

1. **Price the job** — Calculator tab, three steps: property details, services and conditions, then the price.
2. **Generate quote** — produces the customer-facing quote, with a point of contact for the job and its own quote number. Export as PDF or copy as text to send. The quote number moves on by itself once a quote is generated.
3. **Schedule job** or **Log as completed** — scheduled work appears on the Schedule tab with conflict detection; completed work goes to the Job Log with income and costs recorded. A job keeps the number of the quote it came from.

Scheduled jobs show a **Complete** button that moves them into the Job Log, so revenue only counts once it is actually earned.

### Autofill and repeat customers

Business details, worker names, and customer records are remembered as you use the app. Start typing a customer name you have used before and their phone and address fill in automatically. If that customer has completed jobs on record, the app flags them as a repeat and applies your repeat discount without being asked.

---

## Your data

Everything lives in your browser's storage on this one phone. Nothing is uploaded anywhere. No account, no cloud, no server.

That gives you privacy by default, and it puts backups entirely on you.

| Export | Use |
|---|---|
| **Backup** (Settings) | The only file that can restore your data. JSON format, covers job log, schedule, customers and settings. |
| **Export Excel** (Jobs tab) | Taxes and bookkeeping. Every cost broken out, plus net profit and totals. |
| **Export CSV** (Jobs tab) | Plain data for any other program. |

**Excel and CSV are reports, not backups.** Only the JSON backup can restore the app.

### What to actually do

Back up every couple of weeks and save the file to Google Drive, iCloud, or your own email. The app warns you on the Settings screen if it has been more than fourteen days.

Without a backup, your records are lost if you delete the app, lose the phone, or move to a new one.

### Why installing matters

Installed to the home screen, the app asks the operating system to protect its storage so it will not be cleared automatically. Used as an ordinary browser tab, that protection is much weaker — iOS in particular clears storage for sites left unopened for about a week. Install it rather than bookmarking it.

---

## Updating the app later

When `index.html` changes:

1. Open `service-worker.js` and change the cache name on the `CACHE_VERSION` line — `route-ticket-v7` becomes `route-ticket-v8`, and so on.
2. In your repository, upload the changed files again (**Add file** → **Upload files** → **Commit changes**).
3. On your phone, fully close the app and reopen it. The new version loads within a launch or two.

**The version bump is not optional.** The service worker serves whatever it has cached. Without a new cache name, your phone keeps serving the old version indefinitely and your changes will appear to have done nothing.

---

## If something goes wrong

**The Pages URL returns 404**
Give it a full three minutes after enabling Pages. If it persists, confirm the files are in the repository root rather than inside a folder, and that `index.html` is spelled exactly that way in lowercase.

**"Install app" or "Add to Home Screen" is missing**
On iPhone, you are not in Safari. On Android, confirm you are on the `https://` Pages URL rather than a local file. The manifest and service worker must both be present and loading for the install prompt to appear.

**The app opens with an address bar**
It is a bookmark, not an installed app. Delete the icon and repeat the install steps.

**Changes do not appear after uploading**
You did not bump the cache version in `service-worker.js`. Change it, upload again, then fully close and reopen the app.

**PDF export does nothing**
The PDF engine loads from a CDN the first time it is used, so the first export needs an internet connection. After that it is cached and works offline.

**The job log is empty after installing**
Browser storage does not transfer from a browser tab to the installed app — they are treated as separate. If you had entered jobs beforehand, export a backup from the browser first, then restore it inside the installed app.
