# Google Play Store Listing — inammobilestudio.pk

Everything you need to copy/paste into **Google Play Console** for the
`inammobilestudio.pk` mobile shop ledger app.

Live web app: `https://inammobilestudio.vercel.app/`
(Once the paid domain is attached: `https://inammobilestudio.pk/` — update the
URLs below in Play Console at that time.)

---

## 1. App identity

| Field | Value |
| --- | --- |
| App name | `inammobilestudio.pk` |
| Package name (application ID) | `pk.inammobilestudio.ledger` |
| Default language | English |
| App or game | App |
| Category | Business |
| Type | Free |
| Contains ads | No |
| In-app purchases | No |
| Owner / developer | Inam ur Rehman (individual developer account) |
| Contact email | `inammobilestudio@gmail.com` |
| Contact phone / WhatsApp | `+92 305 9906729` (shown as 0305-9906729) |
| Website | `https://inammobilestudio.vercel.app/` |
| Privacy Policy URL | `https://inammobilestudio.vercel.app/privacy.html` |
| Terms of Use URL | `https://inammobilestudio.vercel.app/terms.html` |
| Support URL | `https://inammobilestudio.vercel.app/support.html` |
| Account deletion URL (App content) | `https://inammobilestudio.vercel.app/support.html` |

> Play Console → Store settings also asks for an **external marketing URL** —
> leave it blank or use `https://inammobilestudio.vercel.app/`.

---

## 2. Store listing copy

### App name (max 30 characters)

```
inammobilestudio.pk
```

(19 characters)

### Short description (max 80 characters)

```
Mobile shop ledger: sales, purchases, repairs, bookings, credit & cloud.
```

### Full description (max 4000 characters)

```
inammobilestudio.pk is a clean, professional ledger and billing app made for mobile phone shops. Record every sale, mobile purchase, repair, booking, credit (outstanding) payment, expense, staff payment and store keeper account in one place — in clear English with a simple, fast layout that works on phone and tablet.

Designed for mobile shops that deal in new and second-hand phones, software work, repairing and customer bookings, the app keeps your daily records organised so you always know how much you sold, how much you received, and how much is still pending.

MAIN FEATURES

• Ledger overview and Total Ledger — see total bills, received payments, outstanding credit, expenses, staff payments and net cash at a glance.
• Mobile Sale / Bill — create a bill with customer name, phone, company, model, IMEI, date and payment (Cash, Credit or Partial), and print a receipt.
• Mobile Purchase & Sale — a separate module to record phones you buy from sellers (with seller CNIC/ID card, phone, address and IMEI) and phones you sell to buyers, with Pending / Received status and a ready WhatsApp message for the buyer. These records are kept separate and do not change your main ledger totals.
• Software — record FRP lock, flashing, pattern/password unlock, network unlock and other software jobs.
• Repairing — track repair charges and parts cost for screen, battery, charging port, motherboard and more.
• Booking — record customer bookings with model and service, mark work as Ready, and prepare a WhatsApp message for the customer.
• Credit / Outstanding — see all pending balances grouped by customer, receive full or partial payments, and prepare WhatsApp reminders.
• Expenses — record shop rent, bills, stock, transport and other running costs.
• Staff / Technician — keep staff details, salary and payment records.
• Store Keeper — a separate ledger for every store keeper or shop you deal with, showing total payment, received and pending.
• iCloud ID — keep Apple / iCloud ID records (username, phone, birthday and a hidden password with copy and generate options).
• Customer numbers directory — all customer numbers in one place with WhatsApp, call and copy actions.
• Backup & export — download a JSON backup, export CSV for Excel, print summary reports, and save your shop and owner details for bills and messages.

WHY SHOP OWNERS CHOOSE IT

• Simple English interface with large, clear numbers and print-ready bills.
• Works offline — your ledger stays available without internet and syncs when you are back online.
• Secure cloud sync — each user signs in with their own email and password and gets a private ledger, with cloud backup so you can use the app on another device.
• WhatsApp ready — bills, payment confirmations, reminders and booking updates open in WhatsApp with the message already written; you review and send it yourself.
• No ads, no in-app purchases and no selling of your data.
• Data control — export your data at any time, or delete your account and cloud data from inside the app (Data Backup → Cloud Account → Delete Account).

ACCOUNT ACCESS

An account is needed to use the app. New accounts are requested from the login screen and approved by the shop owner. If you are a shop owner and want to use the app for your shop, contact us on WhatsApp at 0305-9906729 or email inammobilestudio@gmail.com.

PRIVACY & SUPPORT

• Privacy Policy: https://inammobilestudio.vercel.app/privacy.html
• Terms of Use: https://inammobilestudio.vercel.app/terms.html
• Support & Account Deletion: https://inammobilestudio.vercel.app/support.html

inammobilestudio.pk — Mobile Shop Ledger & Billing.
Owner: Inam ur Rehman, Gujranwala, Punjab, Pakistan.
```

> Keep the whole description under 4000 characters (the text above is 3,682
> characters). If you add lines later, check the character counter in
> Play Console.

---

## 3. Graphics & screenshots (upload files from `store/`)

| Play Console asset | Requirement | File |
| --- | --- | --- |
| App icon | 512 × 512 PNG, 32-bit, max 1 MB | `store/play-icon-512.png` |
| Feature graphic | 1024 × 500 PNG/JPEG, no transparency | `store/play-feature-graphic-1024x500.png` |
| Phone screenshots (min 2, max 8) | 16:9 or 9:16, 320–3840 px, PNG/JPEG | `store/screenshots/01-dashboard.png` … `06-booking.png` (all 1080 × 1920) |
| 7-inch tablet screenshots | Optional | Not uploaded (phone app) |
| 10-inch tablet screenshots | Optional | Not uploaded (phone app) |
| Promo video | Optional | Leave blank |

Screenshot order (use this order in Play Console):

1. `01-dashboard.png` — Ledger overview and quick options
2. `02-purchase-sale.png` — Mobile Purchase & Sale module
3. `03-total-ledger.png` — Total Ledger at a glance
4. `04-new-sale.png` — New mobile sale / bill form
5. `05-repair.png` — Repairing accounts
6. `06-booking.png` — Customer bookings

All screenshots show **demo data only** (no real customer names, CNIC, IMEI or
phone numbers). They were captured from the app at v22 in a clean 9:16 viewport.

To regenerate the graphics after a design change:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File store\make-store-assets.ps1
```

---

## 4. App content declarations (Play Console → App content)

### 4.1 Privacy Policy

- Privacy Policy URL: `https://inammobilestudio.vercel.app/privacy.html`
- The policy is written for this app and covers account data, ledger records,
  CNIC/ID and IMEI numbers entered in Mobile Purchase & Sale, cloud storage
  (Supabase), hosting (Vercel / GitHub Pages), WhatsApp hand-off, retention
  and account deletion.

### 4.2 App access (important for review)

- Select: **All functionality in this app is restricted** → add instructions.
- Create a **demo account** before submitting (see `PLAY-STORE-GUIDE.md` →
  "Step 5 — Review demo account") and enter its credentials in the instructions.
- Suggested instruction text (replace the email, password and name):

```
This is a shop ledger app with private, per-user data, so a demo account is provided for review.

Email: play.review@yourdemoemail.com
Password: <strong password>

Steps:
1. Tap the email field, enter the demo email and password above, then tap "Log In".
2. The account is already approved and contains sample records for all sections. Use the tabs at the top (Ledger, Total, Sale, Buy/Sell, Software, Repair, Booking, Credit, Expenses, Staff, Keeper, iCloud, Backup) to explore the app.
3. To test account deletion: Data Backup (Backup tab) → Cloud Account → Delete Account → type DELETE, enter the password and confirm.

All features are available to the demo account. No other login is required.
```

> Provide a **second demo account** in the same instructions if you want the
> reviewer to be able to test deletion and still log back in.

### 4.3 Ads

- Does your app contain ads? **No, my app does not contain ads.**

### 4.4 Content rating questionnaire (IARC)

Answer these as a business/utility app:

| Question | Answer |
| --- | --- |
| Category | Utility, productivity, communication or other → **Other / Business** (whatever Play shows for a bookkeeping tool) |
| Violence, blood, sexual content, nudity | No |
| Profanity / crude humour | No |
| References to drugs, alcohol or tobacco | No |
| Gambling, simulated gambling, betting | No |
| Users can interact / share content with other users | No (each account is private; nothing is posted publicly) |
| Shares user's current location | No |
| Allows users to purchase digital goods | No |
| Unrestricted web access / browser | No |
| User-generated content visible to others | No |

Expected result: **Everyone / 3+** (or "Rated for 3+" depending on region).

### 4.5 Target audience & content

- Target age group: **18 and over** (business tool for shop owners and staff).
- Appeals to children? **No.**
- Store presence: **Yes, this app is designed for business use** (not a children's app).

### 4.6 Financial features

- Does the app provide financial services or features (banking, lending,
  payments, crypto, trading)? **No** — it is a record-keeping / bookkeeping
  ledger; it does not move money, hold funds or provide financial advice.
  (Payments are recorded manually by the user; no payment processing is built in.)

### 4.7 Government app / News app / Health

- Government app: **No**
- News app: **No**
- Health / COVID-19 contact tracing: **No**

### 4.8 Data safety (App content → Data safety)

**Overview answers**

| Question | Answer |
| --- | --- |
| Does your app collect or share any of the required user data types? | **Yes** |
| Is all of the user data collected by your app encrypted in transit? | **Yes** |
| Do you provide a way for users to request that their data be deleted? | **Yes** → `https://inammobilestudio.vercel.app/support.html` (in-app: Data Backup → Cloud Account → Delete Account) |

**Data types**

| Play category | Data type | Collected | Shared | Required / Optional | Purposes |
| --- | --- | --- | --- | --- | --- |
| Personal info | Name | Yes | No | Required (account) and optional in records | App functionality, Account management |
| Personal info | Email address | Yes | No | Required | App functionality, Account management |
| Personal info | Phone number | Yes | No | Optional (account phone and customer/seller phones entered by the user) | App functionality |
| Personal info | Address | Yes | No | Optional (buyer/seller address entered by the user) | App functionality |
| Personal info | User IDs | Yes | No | Required (account identifier for sign-in and cloud sync) | App functionality, Account management |
| Personal info | Other info (CNIC / ID card numbers, IMEI numbers, shop and owner details) | Yes | No | Optional (only when the user enters purchase/sale or shop records) | App functionality |
| Financial info | Other financial info (sales, received payments, outstanding balances, expenses, salaries, store keeper balances entered by the user) | Yes | No | Optional (user-entered records) | App functionality |

**Leave every other Data type unchecked:** Location, Health & fitness, Messages,
Photos & videos, Audio, Files & docs, Calendar, Contacts, Web browsing,
App activity, App info & performance (no analytics/crash SDK), Device or other
IDs (no advertising ID).

**Reminders**

- Data is **not shared** with third parties: Supabase, Vercel and GitHub Pages
  process data as service providers on our behalf; WhatsApp opens only when the
  user taps a message button and the user sends the message themselves. We do
  not sell data and show no ads.
- In the Data safety form, do **not** tick "Data is shared" for any type.
- Do **not** tick "Processed ephemerally" — records are stored in the cloud.
- Under "Data collection is optional or required": mark account information
  (name, email, user ID) as **Required**; ledger/purchase/sale/customer details
  as **Optional** (a user can use the app without filling every section).

---

## 5. Account deletion requirement (Play Console → App content → Account deletion)

- Does the app allow users to create an account? **Yes**
- Account deletion URL: `https://inammobilestudio.vercel.app/support.html`
- Also tick that in-app deletion is available (the in-app path is in the
  Privacy Policy and Support page).

> The in-app **Delete Account** button only completes the full deletion after
> the database function in `supabase/account-deletion.sql` has been run in
> Supabase. Do that **before** uploading your first release — see
> `PLAY-STORE-GUIDE.md` → "Step 1".

---

## 6. Store settings

| Field | Value |
| --- | --- |
| App category | Business |
| Tags | Choose up to 5, e.g. `Ledger`, `Billing`, `Business`, `Inventory`, `Bookkeeping` |
| Contact email | `inammobilestudio@gmail.com` |
| Contact phone | `+92 305 9906729` |
| Website | `https://inammobilestudio.vercel.app/` |
| Countries / regions | All countries (or start with Pakistan + countries you sell to; can be expanded later) |

---

## 7. Release notes (first release — max 500 characters)

```
First release of inammobilestudio.pk — a complete mobile shop ledger and billing app.
• Ledger overview and Total Ledger
• Mobile Sale / Bill and Mobile Purchase & Sale (separate records)
• Software, Repairing and Customer Booking accounts
• Credit / Outstanding, Expenses, Staff and Store Keeper accounts
• iCloud ID records, customer directory, backup & CSV export
• Cloud sync, offline mode and WhatsApp-ready messages
```

---

## 8. Character-limit check sheet

| Field | Limit | Our text | OK |
| --- | --- | --- | --- |
| App name | 30 | `inammobilestudio.pk` (19) | ✅ |
| Short description | 80 | see section 2 | ✅ |
| Full description | 4000 | see section 2 | ✅ |
| Release notes | 500 | see section 7 | ✅ |
