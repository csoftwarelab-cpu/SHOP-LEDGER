# inammobilestudio.pk

**Owner: INAM ASHRAF**

🌐 **Free Live Website (abhi chal raha hai):** **https://inammobilestudio.vercel.app/**
🌐 **Mirror (GitHub Pages):** **https://csoftwarelab-cpu.github.io/SHOP-LEDGER/**
🌐 **Target paid domain:** **https://inammobilestudio.pk/** — PKNIC me available; register + DNS ke baad isi name par live ho jayega. Steps: [`DOMAIN-SETUP.md`](DOMAIN-SETUP.md).

Website par brand sirf **`inammobilestudio.pk`** dikhta hai — header, login, footer, title, PWA manifest sab me purana "INAM MOBILE STUDIO / Shop Ledger" naam hata diya gaya hai. GitHub repo `csoftwarelab-cpu/SHOP-LEDGER` par update karte hi **Vercel aur GitHub Pages dono khud update** ho jate hain.

Mobile shop ka mukammal hisab kitab — Mobile Sale/Bill, Mobile Software Hisab, Mobile Repairing Hisab, Udhar/Cash, Shop ka Kharcha, Shop ka Larka ka Hisab, Shop Keeper ka alag khata, iCloud ID record aur WhatsApp reminders. App **online website** ki tarah bhi chal sakti hai (har user ka apna login, data cloud par mehfooz) aur **offline** bhi — internet na ho to bhi kaam chalta rehta hai.

---

## App Kaise Kholein

### 0. Online Website (sab se asaan — har device par)
**https://csoftwarelab-cpu.github.io/SHOP-LEDGER/** kholein → apne approved email/password se login karein.
- PC, iPhone, Android — jahan marzi kholein, data cloud se same rehta hai.
- Phone me khulne ke baad browser menu → **Add to Home Screen** se app icon bhi bana sakte hain.
- Hosting: **GitHub Pages** (repo `csoftwarelab-cpu/SHOP-LEDGER`). Update karne ka tareeqa: [`GITHUB-PAGES.md`](GITHUB-PAGES.md).

### 1. Sab se asaan tareeqa (offline / local)
Project folder me **`START-APP.bat`** par double click karein.
- Ek local server chalega aur browser khud app khol dega (`http://localhost:8080/`).
- Jo black window khuli hai wo server hai — app chalte waqt usay band na karein. Kaam khatam ho to window band kar dein.
- Is tareeqe me app **install** bhi ho sakti hai aur **offline** bhi chalti hai.

### 2. Direct file
`index.html` par double click karein — app browser me chal jayegi.
- Note: direct file kholne par "Install App" aur full offline cache wala feature kaam nahi karta. Install/offline ke liye `START-APP.bat` use karein.

### 3. Apni marzi ka browser
`START-APP.bat` khud default browser kholta hai. Agar aap Chrome/Edge me kholna chahte hain to app khulne ke baad uska address copy kar ke us browser me paste kar lein (data usi browser me save hoga jis me aap kaam karenge).

### 4. Mobile / Safari (iPhone, iPad, Android) — same Wi-Fi par
1. PC par **`START-LAN.bat`** par double click karein (yeh `server.ps1 -Lan` chalata hai).
2. Black window me **`Mobile / Safari : http://192.168.x.x:8080/`** jaisa address likha aayega (PC ka Wi-Fi IP).
3. Phone (same Wi-Fi par) ke **Safari / Chrome** me wahi address kholein.
4. Pehli dafa Windows Firewall poochh sakta hai — **Allow** karein.
5. iPhone/iPad par Safari me khulne ke baad **Share button → Add to Home Screen** se icon bana lein.

**Note:** Mobile par data phone ke browser me alag save hota hai (PC ke data se alag). PC ka hisab phone par lana ho to Backup JSON download kar ke phone par **Backup Restore** karein. LAN (http) par PWA ka offline cache / "Install app" kaam nahi karta — us ke liye app ko kisi HTTPS hosting (GitHub Pages / Netlify / Cloudflare Pages) par rakh kar Safari me kholein, phir Share → Add to Home Screen.

---

## Online Website (Login + Cloud Sync) — Free

App ko internet par website bana kar **kisi bhi mobile / computer** se use kiya ja sakta hai:

- Har user (Owner / Staff) **apne email aur password** se login karta hai.
- Har login ka ledger **alag** hota hai — koi doosre ka hisab nahi dekh sakta.
- Data **cloud (Supabase)** par mehfooz hota hai aur har device par same rehta hai.
- Internet band ho to app **offline** chalti hai; online aane par khud sync ho jata hai.
- **Live hosting (GitHub Pages):** `https://csoftwarelab-cpu.github.io/SHOP-LEDGER/` (repo `csoftwarelab-cpu/SHOP-LEDGER`, branch `main`).
- **Purani Netlify site (`https://inam-mobile-studio.netlify.app`):** tab tak live hai jab tak Netlify team ke credits khatam hain — naye deploys paused hain. Is liye ab **GitHub Pages** hi main website hai.

**Poori step-by-step guide:** [`ONLINE-SETUP.md`](ONLINE-SETUP.md) — Supabase project, database SQL, email login, keys, Netlify par deploy aur pehla account banane tak.

> Online mode tab chalta hai jab `js/online-config.js` me Supabase ki **Project URL** aur **anon public / publishable key** bhari ho. Dono khali hon to app pehle ki tarah sirf local (browser) mode me chalti hai. **Kabhi `service_role` / secret key use na karein.**

---

## Features

| Tab | Kya karta hai |
| --- | --- |
| **Hisab (Dashboard)** | Total Bill, Cash Wasool, Baqaya (Pending), Total Kharcha, Shop ka Larka ko Diya, Net Cash — sab ek nazar me. Aaj ka hisab, pichlay 7 din ka chart, kaam ki tafseel, recent entries, baqaya customers aur customer bookings. |
| **Mobile Sale** | Mobile sale ka bill: Customer naam, number, company, model, IMEI, Shop ka Larka, price, Cash / Udhar / Aadha. Bill number apne aap `INV-1001, INV-1002...`. |
| **Software** | Mobile software ka kaam: FRP lock, flashing, pattern/password unlock, network unlock waghera. Bill number `SW-1001...`. |
| **Repairing** | Mobile repair ka hisab: fault (screen, battery, charging port...), repair charges aur parts ka kharcha. Bill number `RP-1001...`. |
| **Booking** | Customer ki booking ka record: **Customer ka Naam, Phone Number, Mobile Model Number** aur **Kaam / Service** (jaise **iPhone Bypass — Coming Soon**), booking date, ready date aur notes. Booking number `BK-1001...`. Status: Coming Soon, Ready — Rabta Karein, Rabta Ho Gaya, Mukammal, Cancel. "Taiyar?" dabane par booking Ready ho kar customer ke liye WhatsApp message auto-taiyar khulta hai. Neeche **"Sab Customers ke Numbers"** directory me Sale, Software, Repairing, Booking aur iCloud ID ke tamam customers ke naam aur numbers ek jagah hain — search karein aur **WhatsApp / Call / Copy** se foran rabta karein. Customer numbers ki alag CSV bhi Backup tab se nikalti hai. |
| **Udhar** | Jis customers ka paisa baqaya hai — customer wise group ho kar. Wahan se hi **Wasool** karein; poori ya aadhi payment dono ho sakti hai. Har customer ke saamne **WhatsApp Reminder** button se baqaya ka message auto-taiyar ho kar WhatsApp me khulta hai. |
| **Kharcha** | Dukan ke kharchay: bijli, kiraya, stock, chai pani, transport waghera — category aur waqt ke hisab se filter. |
| **Shop ka Larka** | Shop ke larka/workers ki list, un ka kaam, salary, aur un ko di gayi payments (Salary / Advance / Bonus) ka record. Har entry me Shop ka Larka select kiya ja sakta hai. |
| **Shop Keeper** | Market ke har shop keeper (jaise Capital Mobile) ka alag khata: naam, phone, purana pending aur notes. Naam likhne par pehle add kiye gaye naam suggest hote hain. Har keeper ke card par teen hisab saaf dikhte hain: **Total Payment**, **Received** (jo aa gaya) aur **Pending** (jo baqi hai). Buttons: **Received** (payment aane par), **Pending** (naya udhar/bill), **Khata kholein** aur **WhatsApp**. Har entry me **Mobile Company, Model aur Apple ID** bhi likh sakte hain (jo kaam shop se karwaya ho us ki tafseel ke liye) — ye entry, search, CSV aur report me dikhte hain. Khata kholein se sirf usi keeper ka alag khata (Total Payment, Received, Pending + har entry ke baad ka hisab) dikhta hai. Naya naam entry form me likh kar bhi shop keeper khud add ho jata hai. |
| **iCloud ID** | Apple / iCloud ID banane ka record: **Username (Email), Phone No, Birthday Date, Password** (plus Customer/Label aur Notes optional). Password chhupa rehta hai — eye button se dekhein, copy button se username/phone/password copy karein. "Generate" se strong password bhi ban jata hai. Har ID edit ya delete ho sakti hai. |
| **Backup** | Shop ki settings (naam, owner, phone, address), JSON backup download, backup restore, Excel (CSV) export, Customer Numbers CSV, Summary Report print, App install, aur saara data clear. Online mode me yahan **Cloud Account** card bhi milta hai — login email, sync status, **Abhi Sync Karein** aur **Logout Karein**. |

### Khaas baatein
- **Payment ka tareeqa:** `Cash` (poori payment), `Udhar` (poori baqaya), ya `Aadha` (kuch ab, kuch baad me). Total / Wasool / Baqaya foran nazar aata hai.
- **Wasool (Payment):** kisi bhi pending entry par "Wasool" dabayein, aayi hui raqam likhein — baqaya kam ho jayega aur har payment ka record bhi rahega. Customer ka phone number ho to payment save hote hi **WhatsApp confirmation message** (kitna wasool hua + ab kitna baqaya) khul jata hai (Settings me band/on kar sakte hain).
- **WhatsApp messages:** Backup (Settings) tab me Udhar Reminder, Payment Confirmation aur Shop Keeper ke message templates hain — `{name} {shop} {owner} {amount} {paid} {remaining} {status} {kind}` use kar sakte hain. Message pehle se taiyar ho kar WhatsApp chat me khulta hai; **Send** aap dabate hain. Agar phone number nahi hai to message clipboard me copy ho jata hai. Bheje gaye reminders/confirmations ka log bhi rehta hai.
- **Shop Keeper ka hisab:** Misaal: Total Payment Rs 600, Received Rs 500, Pending Rs 100. `Pending` entry se Total Payment aur Pending barhta hai (udhar/bill, stock/saman, cash, other); `Received` entry se Received barhta hai aur Pending kam hota hai (payment, advance, bonus, other). Har keeper ka apna card aur alag khata hai; Received save hone par WhatsApp confirmation bhi auto-taiyar hota hai.
- **Full automatic WhatsApp / payment detection (roadmap):** App browser me chalti hai (online mode me data cloud par sync hota hai, lekin WhatsApp/payment ke liye koi background server nahi). Is liye WhatsApp ka background auto-send aur JazzCash/Easypaisa/bank payment ka khud detect ho kar baqaya cut hona **is app me mumkin nahi** — us ke liye WhatsApp Business Cloud API (verified business number, approved message templates, access token), payment provider ka merchant API/webhook ya bank SMS forwarder, aur ek alag hosted server (HTTPS) chahiye hota hai (paid services). Filhal app har message **auto-taiyar** karti hai aur ek click par WhatsApp kholti hai; payment aap "Wasool" se record karte hain.
- **Search & Filter:** har list me naam, number, model, bill number se search aur status / waqt / Shop ka Larka ke filter.
- **Print / PDF:** har entry par receipt print hota hai aur Backup tab se poora Summary Report print hota hai. Print dialog me "Save as PDF" select kar ke PDF bhi bana sakte hain.
- **iCloud ID:** Username ke saath Phone No, Birthday Date aur Password save hote hain. Password list me `••••••••` chhupa rehta hai. Backup JSON / CSV / Summary Report me iCloud IDs bhi shamil hoti hain.
- **Booking (iPhone Bypass — Coming Soon):** customer ka naam, phone number, model number aur kaam likh kar booking darj karein; status default **Coming Soon** rehta hai. Jab kaam taiyar ho to "Taiyar?" dabayein — booking **Ready — Rabta Karein** ho jati hai aur customer ke liye WhatsApp message (model aur kaam ke saath) taiyar khulta hai. Booking edit/delete bhi ho sakti hai. **Sab Customers ke Numbers** directory har customer ka number (Sale, Software, Repairing, Booking, iCloud ID se) ek jagah dikhati hai, jahan se WhatsApp, Call ya Copy kiya ja sakta hai; search naam, number ya model se hoti hai. Ye sab aap ke ledger (local cache + online mode me cloud) me save hota hai; "rabta" WhatsApp / phone call ke zariye aap khud karte hain.
- **Bill numbers:** automatically badhte hain — `INV-` (Sale), `SW-` (Software), `RP-` (Repairing), `BK-` (Booking).
- **Har cheez edit/delete** ho sakti hai (delete se pehle confirmation aata hai).

---

## App Install Karein (Phone / Laptop)

- **Android (Chrome):** menu `⋮` → **Install app** / **Add to Home screen**.
- **iPhone / iPad (Safari):** Share button → **Add to Home Screen**.
- **Laptop / PC (Chrome / Edge):** address bar me install icon ya menu → **Install INAM Ledger**.
- App khulne ke baad header me **Install App** button bhi aa sakta hai (jab browser allow kare).

Pehli baar `START-APP.bat` se kholne ke baad app ke saare files cache ho jate hain, phir **internet ke baghair** bhi chalti hai (localhost par server chalna zaroori hai).

---

## Data aur Backup (Zaroori Baat)

- **Local mode (config khali):** data **isi browser aur isi device ke andar** (Local Storage) save hota hai — kahin internet par nahi jata.
- **Online mode (login + cloud):** data Supabase cloud par mehfooz hota hai aur har device par same rehta hai. Is browser me cache bhi rehti hai taake offline kaam chalta rahe; online aane par changes khud sync ho jate hain. Header ka **Synced / Retry Sync** chip aur Backup tab ka **Cloud Account** card sync ki halat batate hain.
- Browser ka data/cache clear karne, incognito mode, ya browser badalne par **local mode** ka data alag ho sakta hai; online mode me naye device par sirf email/password se login karein.
- **Hafte/mahine me ek baar "Backup Download (JSON)" zaroor karein** — cloud hone ke baad bhi yeh aap ki apni copy hoti hai.
- Naya mobile / laptop lein ya data wapis chahiye ho to **"Backup Restore (JSON)"** se file select karein.
- Excel me hisab dekhne ke liye **"Excel / CSV Export"** use karein.
- iCloud IDs ke **passwords bhi ledger aur Backup file me** save hote hain — Backup file sambhal kar rakhein aur kisi ke saath share na karein.
- "Saara Data Clear Karein" sab kuch hamesha ke liye mita deta hai (online mode me cloud se bhi) — pehle backup le lein.
- Online mode me **Logout** karne par is device ka local cache saaf ho jata hai taake agla user pichhle user ka hisab na dekhe.

---

## Files (Project Structure)

```
SHOP LEDGER/
├─ START-APP.bat            → Double click: local server + browser kholta hai
├─ START-LAN.bat            → Double click: server Wi-Fi/LAN par khulta hai (mobile / Safari ke liye)
├─ server.ps1               → Windows PowerShell local server (port 8080; -Lan se mobile access)
├─ index.html               → App ka main page
├─ manifest.webmanifest     → PWA app info (install ke liye)
├─ sw.js                    → Service Worker (offline cache)
├─ css/styles.css           → Poori design / wallpaper / print styles
├─ js/app.js                → App ka saara hisab logic + online login/sync
├─ js/online-config.js      → Supabase Project URL + anon public key (online mode)
├─ js/vendor/supabase.min.js → Login/cloud library (offline copy)
├─ supabase/schema.sql      → Cloud database table + security (SQL Editor me chalayein)
├─ ONLINE-SETUP.md          → Online website banane ki step-by-step guide
├─ assets/
│   ├─ wallpaper.svg        → Branded wallpaper (INAM MOBILE STUDIO / INAM ASHRAF)
│   ├─ logo.svg             → IMS logo
│   ├─ icon-192.png, icon-512.png, icon-maskable-512.png
│   ├─ apple-touch-icon.png, favicon.png
└─ README.md                → Yeh file
```

**Requirements:** Windows 10/11 + PowerShell (local server ke liye) aur koi bhi modern browser (Chrome, Edge, Safari, Firefox). **Offline/local mode** ke liye internet ki zaroorat nahi. **Online mode** ke liye free Supabase + Netlify accounts (guide: `ONLINE-SETUP.md`).

---

*INAM MOBILE STUDIO — Owner: INAM ASHRAF — Shukriya!*
