# Google Play Store Publishing Guide — inammobilestudio.pk

Step-by-step guide to publish the **inammobilestudio.pk** mobile shop ledger app
on Google Play. No coding or Android Studio is needed — the Android app is built
from the live website with **PWABuilder** and uploaded as an Android App Bundle
(`.aab`).

Live web app: `https://inammobilestudio.vercel.app/`
(After `inammobilestudio.pk` is attached, replace the domain in the Play Console
URLs and store listing.)

---

## What is already prepared (v22, app version 1.6.0)

| Item | Where |
| --- | --- |
| Privacy Policy page | `/privacy.html` → `https://inammobilestudio.vercel.app/privacy.html` |
| Terms of Use page | `/terms.html` → `https://inammobilestudio.vercel.app/terms.html` |
| Support & Account Deletion page | `/support.html` → `https://inammobilestudio.vercel.app/support.html` |
| In-app account deletion | Data Backup → Cloud Account → **Delete Account** (type `DELETE` + password) |
| Database function for full deletion | `supabase/account-deletion.sql` — **you must run this once in Supabase** (Step 1) |
| Play Store listing copy & Data safety answers | `store/play-listing.md` |
| Play icon (512 × 512) | `store/play-icon-512.png` |
| Feature graphic (1024 × 500) | `store/play-feature-graphic-1024x500.png` |
| 6 phone screenshots (1080 × 1920) | `store/screenshots/01-dashboard.png` … `06-booking.png` |
| App manifest for building | `/manifest.webmanifest` |

**App identity used everywhere:** package ID `pk.inammobilestudio.ledger`,
app name `inammobilestudio.pk`, version name `1.6.0`, version code `22`.

---

## Timeline (what to expect)

| Stage | Time |
| --- | --- |
| Google Play Console account + identity verification | 1–2 days (often same day) |
| Steps 1–6 below (SQL, build, demo account, internal test) | 1–2 hours |
| Closed testing on a personal account (12 testers × 14 days) | 14 days, cannot be skipped |
| Google review of production release | usually 1–7 days |

> **Personal vs organisation account:** a **personal** developer account created
> after 13 Nov 2023 must run closed testing with **12 testers opted in for 14
> continuous days** before applying for production access. An organisation
> account (needs D-U-N-S number) is exempt. For a single shop, the personal
> account ($25 one-time) is the normal choice.

---

## Step 1 — Turn on in-app account deletion (required before submitting)

The **Delete Account** button in the app first deletes the cloud ledger and then
calls a secure database function (`delete_my_account`) that deletes the login
account itself. That function must be installed in Supabase **once**.

1. Open `https://supabase.com/dashboard` and select the shop's project.
2. Open **SQL Editor → New query**.
3. Copy everything from `supabase/account-deletion.sql` (in this project) and
   paste it into the editor, then click **Run**.
   Expected result: `Success. No rows returned`.
4. Test it on a **throw-away account** (never on the real shop owner account):
   - In the app, log in as the throw-away user → **Data Backup** tab →
     **Cloud Account** card → **Delete Account**.
   - Type `DELETE`, enter the password and confirm.
   - You should see the message: *"Your account and cloud ledger data have been
     permanently deleted."* and be logged out.
   - Log in again with the same email/password — it must fail.
   - In Supabase: **Authentication → Users** and **Table Editor → ledgers**
     should no longer show that user.
5. If the function is missing, the app falls back to deleting only the ledger
   and showing an email-request dialog. That fallback is **not** enough for
   Play's in-app deletion requirement — so make sure Step 1 succeeded.

> The function only deletes the account of the user who is currently signed in
> (`auth.uid()`), so no one can delete someone else's account.

---

## Step 2 — Build the Android App Bundle (AAB) with PWABuilder

1. Go to `https://www.pwabuilder.com/`.
2. Enter `https://inammobilestudio.vercel.app/` and click **Start**.
3. The report should show the app is installable (manifest + service worker
   found). Click **Package For Stores** → **Android**.
4. Use these values:

   | Field | Value |
   | --- | --- |
   | Package ID | `pk.inammobilestudio.ledger` |
   | App name | `inammobilestudio.pk` |
   | Short name | `inammobilestudio.pk` |
   | Launcher name | `inammobilestudio.pk` |
   | Version | `1.6.0` |
   | Version code | `22` |
   | Display mode | Standalone |
   | Host | `inammobilestudio.vercel.app` |
   | Start URL | `https://inammobilestudio.vercel.app/index.html#dashboard` |
   | Signing key | **Create new** (let PWABuilder generate a key) |
   | Include source code | Tick this (keeps a full copy for future updates) |
   | WebView fallback | Enable if the option is shown (works on phones without Chrome) |

   > **Version rule:** every upload to Play must have a version code higher than
   > any previous upload. Tip: keep `version name` = app `APP_VERSION` and
   > `version code` = web build number (v22 → 22, next v23 → 1.7.0 / 23).

5. Click **Download Package** to get the **`.aab`** file for Google Play.
   Optionally also download the **test APK** (or use the `.apk` / `.aab`
   testing option) to try on your own phone first:
   - Copy the APK to the phone → allow "Install unknown apps" → open → log in.
   - If the app opens full-screen with **no browser address bar**, everything
     is working. If an address bar appears at the top, that is the Digital
     Asset Links step (Step 4) — it fixes itself once `assetlinks.json` is live
     and the app is installed from Play.
6. **Save these files somewhere safe (never share them):**
   - the `.aab` file
   - the signing key / keystore file and its passwords (from the downloaded zip)
   - the downloaded source code zip (so a developer can rebuild in future)
   - `assetlinks.json` if PWABuilder generated one

> Lost signing key = you cannot upload updates to the same Play listing without
> a support request. Back it up in at least two places (e.g. PC + Google Drive
> private folder).

---

## Step 3 — Create the Play Console account and the app

1. Go to `https://play.google.com/console`.
2. Create a **personal developer account**: pay the **one-time $25** fee, fill
   in your legal name (**Inam ur Rehman**), address and contact details, and
   complete identity verification (CNIC / ID document may be requested).
3. Click **Create app** and fill:
   - App name: `inammobilestudio.pk`
   - Default language: `English (United States)` or `English (Pakistan)`
   - App or game: **App**
   - Free or paid: **Free**
   - Accept the developer program policies → **Create app**.
4. Open **Dashboard** — it shows a checklist of everything still needed. Work
   through the next two steps, then the Store listing fields from
   `store/play-listing.md`.

---

## Step 4 — Digital Asset Links (removes the browser address bar)

For the installed Android app to open full-screen without a browser address bar,
the website must publish `.well-known/assetlinks.json` containing the **SHA-256
fingerprint of the app signing key**.

1. Upload the `.aab` first (Step 6 Internal testing) so the app exists in Play
   Console.
2. In Play Console: **Test and release → Setup → App integrity → App signing
   key certificate → Copy SHA-256 fingerprint**.
   - Use the **App signing key** fingerprint (shown by Play), *not* the upload
     key — Google Play re-signs your bundle with its app signing key.
3. Create a file in the GitHub repo (`csoftwarelab-cpu/SHOP-LEDGER`, branch
   `main`):
   - **Add file → Create new file**
   - File name: `.well-known/assetlinks.json`
   - Contents:

   ```json
   [
     {
       "relation": ["delegate_permission/common.handle_all_urls"],
       "target": {
         "namespace": "android_app",
         "package_name": "pk.inammobilestudio.ledger",
         "sha256_cert_fingerprints": ["PASTE_SHA256_FINGERPRINT_HERE"]
       }
     }
   ]
   ```

   - Click **Commit changes**. Vercel and GitHub Pages redeploy automatically.
4. Open `https://inammobilestudio.vercel.app/.well-known/assetlinks.json` in a
   browser — it must show the JSON (not 404).
5. Optional verification: open
   `https://digitalassetlinks.googleapis.com/v1/statements:list?source.web.site=https://inammobilestudio.vercel.app/&relation=delegate_permission/common.handle_all_urls`
   — it should return the same statement.
6. Reinstall the app from the Play testing link (uninstall the old copy first)
   — the address bar should be gone.

> If you later change the signing key or publish under the paid domain, repeat
> this step with the new fingerprint / domain.

---

## Step 5 — Create the review demo account (for Google reviewers)

Google reviewers cannot see inside a private ledger, so the app needs a working
demo login. Do this **before** filling "App access".

1. Pick a real Gmail address you control, for example
   `inammobilestudio+playreview@gmail.com` (Gmail "+" aliases arrive in your
   normal inbox), and a strong password (12+ characters).
2. On `https://inammobilestudio.vercel.app/` (logged out) click **New Account?
   Send request**, fill:
   - Full Name: `Play Review`
   - Phone: `0305-9906729`
   - Email: the demo Gmail address above
   - Password: the strong password
3. If a "Confirm Your Email" screen appears, open the Gmail inbox and click the
   confirmation link, then log in.
4. Log in with the **owner account** (`csoftwarelab@gmail.com`):
   - **Data Backup → Access Requests** → click **Allow** next to the demo
     email. (Or use "Allow Email First" before the demo requests access.)
5. Log in as the demo user → add **a few sample records** in different tabs
   (one sale, one purchase, one purchase-sale, one repair, one booking, one
   expense) so the reviewer can see the app with data → log out.
6. Create a **second demo account** (e.g.
   `inammobilestudio+playreview2@gmail.com`) the same way. Use this one for the
   reviewer to test **Delete Account** without losing the main demo account.
7. In Play Console → **App content → App access**:
   - Choose **All functionality in this app is restricted**
   - Add the two demo accounts and the instructions text from
     `store/play-listing.md` (section 4.2).
8. Do **not** delete, rename or block the demo accounts while the app is under
   review.

---

## Step 6 — Fill Play Console "App content" and "Store listing"

Use `store/play-listing.md` for every answer and copy-paste block.

Checklist inside Play Console:

- [ ] **App access** — demo accounts + steps added (Step 5)
- [ ] **Ads** — No ads
- [ ] **Content rating** — questionnaire completed (answers in `play-listing.md` §4.4)
- [ ] **Target audience** — 18+ (answers in §4.5)
- [ ] **Data safety** — completed (answers in §4.8) with deletion URL
      `https://inammobilestudio.vercel.app/support.html`
- [ ] **Privacy Policy** — `https://inammobilestudio.vercel.app/privacy.html`
- [ ] **Account deletion** — URL + in-app deletion confirmed (§5)
- [ ] **Financial features / Government / News / Health** — No (§4.6, §4.7)
- [ ] **Store listing** — title, short + full description, icon, feature
      graphic, 6 screenshots, category **Business**, contact email
      `inammobilestudio@gmail.com`, phone `+92 305 9906729`, website URL
- [ ] **Pricing & distribution** — Free; countries selected

Every section must show a green tick before you can roll out to production.

---

## Step 7 — Test, then run the 14-day closed test

1. **Internal testing** (fast smoke test first):
   - Play Console → **Test and release → Testing → Internal testing** →
     **Create new release**.
   - Upload the `.aab` from Step 2, paste the short release notes from
     `store/play-listing.md` §7 → **Next → Save → Review release → Start
     rollout to Internal testing**.
   - On the **Testers** tab add your own Gmail address, open the **opt-in
     link** on your phone, accept the invite, install from Play Store.
   - Test on the installed app: log in, add/edit/delete an entry, verify cloud
     sync on another device/login, open Backup → Download Backup, and on the
     second demo account test **Delete Account**.
2. **Closed testing** (required for personal accounts before production):
   - **Testing → Closed testing → Create track** (or use the default "Alpha"
     track) → **Create new release** → upload the same `.aab` → rollout.
   - **Testers** tab: create an email list with **at least 12 real Gmail
     addresses** of friends, family and other shopkeepers. Add all 12+ to the
     list.
   - Share the opt-in link with them on WhatsApp. Each tester must:
     1. Open the opt-in link and **Accept invite**,
     2. Install the app from Google Play,
     3. Keep the app installed and stay opted in for **14 full days**
        (removing a tester resets the count).
   - Note the date the 12th tester joined. After 14 continuous days, the
     Dashboard shows **Apply for production access** — apply and answer the
     short questionnaire (how you recruited testers, the feedback you received,
     changes you made).
   - Tip: ask testers to try Sale, Purchase & Sale, Repair and Booking and send
     you one line of feedback each — you can mention this in the application.

> If your Play Console account is an **organisation** account (not personal),
> the 12-tester requirement does not apply — you can go straight to production
> after internal testing passes.

---

## Step 8 — Production release

1. Play Console → **Production → Create new release** (or promote the tested
   release) → upload the `.aab` → release notes from `store/play-listing.md` §7
   → **Next → Save → Review release → Start rollout to Production**.
2. Confirm the release summary shows no errors. Play may warn about the
   **target API level** — new apps must target the current Android API level
   required by Play (for 2026: Android 16 / API 36; older API 35 may still be
   accepted for existing apps). If Play blocks the upload:
   - Re-run PWABuilder (it uses the latest template), or
   - open the source code zip and ask a developer to raise `targetSdkVersion`
     to the required level in Android Studio, then rebuild and sign a new AAB.
3. Review usually takes **1–7 days** for new personal developer accounts. Watch
   `inammobilestudio@gmail.com` for any message from Google Play — if they ask
   for a fix, respond within the deadline given (usually 7 days).
4. When approved, the app is live at
   `https://play.google.com/store/apps/details?id=pk.inammobilestudio.ledger`.
   Add that link to your Facebook/Instagram page and WhatsApp.

---

## Publishing updates later

| Change type | What to do |
| --- | --- |
| App features / text / styling on the website (JS, CSS, HTML) | Nothing for Play — the Android app loads the live site, so updates reach installed apps automatically. Just deploy to GitHub as usual and bump `APP_VERSION` / `?v=` when you do a release. |
| App name, icon, splash screen, Android shell, permissions, package | Rebuild with PWABuilder (higher version code, e.g. `1.7.0` / `23`), upload the new `.aab` to **Production → Create new release**, roll out. |
| Store listing text / screenshots | Play Console → **Grow → Store presence → Main store listing** → edit → Save. |
| New signing key or new domain | Repeat Step 4 (`assetlinks.json`) with the new SHA-256 / domain. |
| Paid domain `inammobilestudio.pk` goes live | Update Privacy Policy URL, Account deletion URL, website URL in Play Console and in `store/play-listing.md`; add the domain's fingerprint to `assetlinks.json` (keep the Vercel entry too during transition). |

---

## Common Play review problems and fixes

| Problem | Fix |
| --- | --- |
| "Privacy policy link is broken" | Open `https://inammobilestudio.vercel.app/privacy.html` in a private window — it must load without login. Re-deploy if 404. |
| "Account deletion requirement not met" | Step 1 SQL must be applied — test Delete Account on a throw-away account end-to-end and confirm the login stops working afterwards. |
| "App access — reviewers could not log in" | Demo accounts must be already **approved** by the owner (Step 5), password must work, email confirmed, and steps written in the App access box. |
| App opens with browser address bar | `assetlinks.json` missing or wrong fingerprint/package. Recheck Step 4 using the **App signing key** SHA-256 and reinstall from Play. |
| "Target API level too low" (upload rejected) | Regenerate with latest PWABuilder, or raise `targetSdkVersion` in Android Studio (Step 8). |
| "Closed testing not completed" | 12 testers must be opted in continuously for 14 days — check each tester actually accepted + installed; re-share the opt-in link with anyone missing. |
| "Demo account was deleted during review" | Use the second demo account for deletion tests, and keep the main demo account data minimal. If deleted, recreate and approve the same email, then reply to Google. |
| Blank/offline screen on first open | The device had no internet. App needs one online launch to load; offline cache works after the first visit. |

---

## Final pre-submission checklist

- [ ] `supabase/account-deletion.sql` executed in Supabase; delete-account tested end-to-end on a throw-away user
- [ ] Live site at v22 / app 1.6.0: `index.html`, `js/app.js`, `css/styles.css`, `sw.js` updated on GitHub `main` and deployed to Vercel (and GitHub Pages mirror)
- [ ] `privacy.html`, `terms.html`, `support.html`, `css/legal.css` reachable publicly (no login needed)
- [ ] `store/play-listing.md` copy + `store/` graphics ready
- [ ] Play Console account active ($25 paid, identity verified)
- [ ] Review demo accounts created, approved and pre-filled with sample data
- [ ] `.aab` built with PWABuilder (package `pk.inammobilestudio.ledger`, version 1.6.0 / code 22), signing key backed up
- [ ] `.well-known/assetlinks.json` published after first upload (Step 4)
- [ ] Internal testing passed on a real phone
- [ ] 12 testers recruited for closed testing (personal account) and 14-day count started
- [ ] Store listing + App content + Data safety all completed (green ticks)
- [ ] Production release rolled out and approved
