# INAM MOBILE STUDIO — Shop Ledger

**Owner: INAM ASHRAF**

Mobile shop ka mukammal hisab kitab — Mobile Sale/Bill, Mobile Software Hisab, Mobile Repairing Hisab, Udhar/Cash, Shop ka Kharcha aur Larko (workers) ka Hisab. Saara data aap ke browser me mehfooz save hota hai, internet ki zaroorat nahi.

---

## App Kaise Kholein

### 1. Sab se asaan tareeqa (recommended)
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

## Features

| Tab | Kya karta hai |
| --- | --- |
| **Hisab (Dashboard)** | Total Bill, Cash Wasool, Baqaya (Pending), Total Kharcha, Larko ko Diya, Net Cash — sab ek nazar me. Aaj ka hisab, pichlay 7 din ka chart, kaam ki tafseel, recent entries aur baqaya customers. |
| **Mobile Sale** | Mobile sale ka bill: Customer naam, number, company, model, IMEI, Shop ka Larka, price, Cash / Udhar / Aadha. Bill number apne aap `INV-1001, INV-1002...`. |
| **Software** | Mobile software ka kaam: FRP lock, flashing, pattern/password unlock, network unlock waghera. Bill number `SW-1001...`. |
| **Repairing** | Mobile repair ka hisab: fault (screen, battery, charging port...), repair charges aur parts ka kharcha. Bill number `RP-1001...`. |
| **Udhar** | Jis customers ka paisa baqaya hai — customer wise group ho kar. Wahan se hi **Wasool** karein; poori ya aadhi payment dono ho sakti hai. |
| **Kharcha** | Dukan ke kharchay: bijli, kiraya, stock, chai pani, transport waghera — category aur waqt ke hisab se filter. |
| **Larke** | Shop ke larko/workers ki list, un ka kaam, salary, aur un ko di gayi payments (Salary / Advance / Bonus) ka record. Har entry me worker select kiya ja sakta hai. |
| **iCloud ID** | Apple / iCloud ID banane ka record: **Username (Email), Phone No, Birthday Date, Password** (plus Customer/Label aur Notes optional). Password chhupa rehta hai — eye button se dekhein, copy button se username/phone/password copy karein. "Generate" se strong password bhi ban jata hai. Har ID edit ya delete ho sakti hai. |
| **Backup** | Shop ki settings (naam, owner, phone, address), JSON backup download, backup restore, Excel (CSV) export, Summary Report print, App install, aur saara data clear. |

### Khaas baatein
- **Payment ka tareeqa:** `Cash` (poori payment), `Udhar` (poori baqaya), ya `Aadha` (kuch ab, kuch baad me). Total / Wasool / Baqaya foran nazar aata hai.
- **Wasool (Payment):** kisi bhi pending entry par "Wasool" dabayein, aayi hui raqam likhein — baqaya kam ho jayega aur har payment ka record bhi rahega.
- **Search & Filter:** har list me naam, number, model, bill number se search aur status / waqt / worker ke filter.
- **Print / PDF:** har entry par receipt print hota hai aur Backup tab se poora Summary Report print hota hai. Print dialog me "Save as PDF" select kar ke PDF bhi bana sakte hain.
- **iCloud ID:** Username ke saath Phone No, Birthday Date aur Password save hote hain. Password list me `••••••••` chhupa rehta hai. Backup JSON / CSV / Summary Report me iCloud IDs bhi shamil hoti hain.
- **Bill numbers:** automatically badhte hain — `INV-` (Sale), `SW-` (Software), `RP-` (Repairing).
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

- Aap ka data **isi browser aur isi device ke andar** (Local Storage) save hota hai — kahin internet par nahi jata.
- Browser ka data/cache clear karne, incognito mode, ya browser badalne par data alag ho sakta hai.
- **Hafte me ek baar "Backup Download (JSON)" zaroor karein.**
- Naya mobile / laptop lein ya data wapis chahiye ho to **"Backup Restore (JSON)"** se file select karein.
- Excel me hisab dekhne ke liye **"Excel / CSV Export"** use karein.
- iCloud IDs ke **passwords bhi isi browser aur Backup file me** save hote hain — Backup file sambhal kar rakhein aur kisi ke saath share na karein.
- "Saara Data Clear Karein" sab kuch hamesha ke liye mita deta hai — pehle backup le lein.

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
├─ js/app.js                → App ka saara hisab logic
├─ assets/
│   ├─ wallpaper.svg        → Branded wallpaper (INAM MOBILE STUDIO / INAM ASHRAF)
│   ├─ logo.svg             → IMS logo
│   ├─ icon-192.png, icon-512.png, icon-maskable-512.png
│   ├─ apple-touch-icon.png, favicon.png
└─ README.md                → Yeh file
```

**Requirements:** Windows 10/11 + PowerShell (server ke liye) aur koi bhi modern browser (Chrome, Edge, Safari, Firefox). Koi internet ya extra software nahi chahiye.

---

*INAM MOBILE STUDIO — Owner: INAM ASHRAF — Shukriya!*
