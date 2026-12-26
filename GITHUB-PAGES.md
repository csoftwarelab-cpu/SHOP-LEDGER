# GitHub Pages — Website Live & Update Guide

**Live website:** https://csoftwarelab-cpu.github.io/SHOP-LEDGER/

- GitHub account: `csoftwarelab-cpu`
- Repository: `https://github.com/csoftwarelab-cpu/SHOP-LEDGER` (Public, branch `main`)
- Hosting: GitHub Pages → Deploy from a branch → `main` / `(root)`
- HTTPS: On (default `github.io` domain)
- Last updated: 27 Dec 2026

---

## Website me kya kya files hain

| Path | Kaam |
|---|---|
| `index.html` | Main page (login screen + app shell). CSS/JS links par `?v=14` version laga hai taake purana cache na aaye. |
| `css/styles.css` | App ka design (navy/gold) |
| `js/online-config.js` | Supabase Project URL + anon public key + owner email |
| `js/app.js` | Pura app (hisab, sale, software, repairing, booking, udhar, kharcha, larka, shop keeper, iCloud ID, backup, login) |
| `js/vendor/supabase.min.js` | Supabase client library |
| `assets/` | Logo, wallpaper, icons (PWA) |
| `manifest.webmanifest` | PWA / Add to Home Screen info |
| `sw.js` | Service worker — offline support + auto update (ab network-first `no-store`, cache `ims-ledger-v15`) |
| `README.md` | Project guide |

---

## Naya update kaise karein (bina Git ke, browser se)

1. `https://github.com/csoftwarelab-cpu/SHOP-LEDGER` kholein → **Add file → Upload files**.
2. Jis folder ki file badalni hai us folder me jayein (maslan `css`), ya seedha URL kholein:
   - Root: `https://github.com/csoftwarelab-cpu/SHOP-LEDGER/upload/main`
   - Assets: `.../upload/main/assets`
   - CSS: `.../upload/main/css`
   - JS: `.../upload/main/js`
   - Supabase client: `.../upload/main/js/vendor`
3. Purani file ke **same naam** ki nayi file choose karein → GitHub khud replace kar dega.
4. **Commit changes** dabayein → 30–60 second me website update ho jati hai.
5. Agar `index.html` ya `sw.js` badla hai to `sw.js` me `CACHE = 'ims-ledger-v16'` (number barhayein) aur `index.html` me `?v=14` ko naye number kar dein taake purane visitors ko foran naya version mile.

> Note: GitHub web upload file ko usi folder me rakhta hai jis folder ke upload URL se upload karein. Is project me files proper folders (`css/`, `js/`, `assets/`) me uploaded hain.

---

## Cache / service worker (zaroori)

- `sw.js` ab pages aur JS/CSS ko **network-first (`cache: 'no-store'`)** laata hai — is liye naya update foran milta hai; internet band ho to cache se chalta hai.
- Purane visitors jinho ne pehle toota hua GitHub Pages version khola tha, un ke browser me purana service worker (`ims-ledger-v2`) ho sakta hai. Un ke liye ek dafa ye link kholein:
  **https://csoftwarelab-cpu.github.io/SHOP-LEDGER/?v=15**
  Is se naya app load hota hai, naya service worker install hota hai aur page khud reload ho jata hai. Us ke baad simple link bhi theek chalta hai.
- `index.html` me CSS/JS links par `?v=14` hai taake purana HTTP cache bypass ho.

---

## Supabase (login / cloud)

- Project URL: `https://inddtnecjhtwnnxwwkhd.supabase.co`
- Anon public key: `js/online-config.js` me (public rakhna safe hai; RLS data protect karta hai).
- Owner email: `csoftwarelab@gmail.com`
- Login GitHub Pages par test kiya: Supabase auth endpoint reachable hai (`invalid_credentials` response so normal login kaam karega).
- **Baad me karna ho to:** Supabase Dashboard → Authentication → URL Configuration me:
  - Site URL: `https://csoftwarelab-cpu.github.io/SHOP-LEDGER/`
  - Redirect URLs me add karein: `https://csoftwarelab-cpu.github.io/SHOP-LEDGER/**`
  (Sirf "Password bhool gaye?" reset email link ke liye zaroori hai; normal login ke liye nahi.)

---

## Purani Netlify site

- `https://inam-mobile-studio.netlify.app` — published site abhi bhi live hai lekin Netlify team ke production deploys paused hain (credits khatam). Is liye naya update yahan nahi jata.
- GitHub Pages ab main website hai.
