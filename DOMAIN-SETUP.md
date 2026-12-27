# inammobilestudio.pk — Domain Connect Guide

**Status (27 Dec 2026):** `inammobilestudio.pk` PKNIC me **registered nahi hai** (available). Website ka naam/brand pehle se **`inammobilestudio.pk`** rakha gaya hai; domain register + DNS hone par link bhi yahi ho jayega.

Abhi chal rahe free links:
- **https://inammobilestudio.vercel.app/** (main free link, auto-update)
- **https://csoftwarelab-cpu.github.io/SHOP-LEDGER/** (mirror)

---

## Step 1 — Domain register karein (payment aap karein)

**Official PKNIC (`.pk` registry)** — Sign Up page browser me khul raha hai: https://pknic.net.pk/create-user.html
1. https://pknic.net.pk/ → **Sign Up** (ya upar wala direct link) → **Create new account**.
2. Form me bharein:
   - **Organization Name:** `inammobilestudio.pk` (ya apni registered business/legal name)
   - **Role Name:** `Domain Manager`
   - **Contact First / Last Name**, **Address**, **City** (`Gujranwala`), **Country** (`Pakistan`), **State** (`Punjab`), **Postal Code**, **Email** (working email — verification/OTP yahan aayega), **Phone**
   - **Username** (letter se shuru), **Password** ×2, **Security question/public + answer**, **Agree** checkbox → **Create New Account**
3. Email verify kar ke **My Account → Billing → Add Domain Credits**:
   - PKNIC payment methods: **Credit Card**, **Pre-paid Card** (reseller se: https://pk6.pknic.net.pk/pk5/ppc.PK), ya **Cheque / Bank Draft** ('PKNIC (PVT) Ltd', payment slip ke saath, Lahore office). **Cash nahi hota.**
   - Price (2026): **Rs. 2100 / year**, biennial billing (2 saal = Rs. 4200 approx). International: `$15.99/year`.
4. **Register Domain → Register Domains** → `inammobilestudio.pk` select karein, registrant/owner details (CNIC/naam) sahi bharein → submit.

> Agar aap local reseller se Easypaisa/JazzCash se lena chahte hain to bhi theek hai — bas domain aap ke naam par registered hona chahiye aur aap ko **DNS / Nameserver edit** ka access milna chahiye.

---

## Step 2 — DNS records set karein (PKNIC / reseller / Cloudflare)

Domain DNS panel me ye records add karein:

| Type | Name / Host | Value |
|---|---|---|
| A | `@` (root) | `185.199.108.153` |
| A | `@` (root) | `185.199.109.153` |
| A | `@` (root) | `185.199.110.153` |
| A | `@` (root) | `185.199.111.153` |
| CNAME | `www` | `csoftwarelab-cpu.github.io` |

Agar DNS provider AAAA (IPv6) support karta hai to ye bhi add kar sakte hain:
`2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`

**Important:** DNS propagation me 15 min – few hours lag sakte hain. Jab tak DNS nahi lagta, custom domain GitHub Pages par activate **na** karein — warna `github.io` link bhi `inammobilestudio.pk` par redirect ho kar band nazar aayega.

---

## Step 3 — DNS ready hone par batayein

Aap ke batane par main ye kar dunga:
1. GitHub repo `csoftwarelab-cpu/SHOP-LEDGER` → Settings → Pages → **Custom domain** = `inammobilestudio.pk` → Save.
2. **Enforce HTTPS** ON (GitHub Let's Encrypt certificate auto banayega).
3. `index.html` me `og:url` aur `og:image` ko `https://inammobilestudio.pk/` par update karunga.
4. Supabase → Authentication → URL Configuration me:
   - Site URL: `https://inammobilestudio.pk/`
   - Redirect URLs: `https://inammobilestudio.pk/**`
   (Password reset email link ke liye.)
5. Test: `https://inammobilestudio.pk/` login screen + cloud sync.

---

## Step 4 — Marketing links update (optional, domain live hone ke baad)

- Facebook Page / Instagram bio / WhatsApp Business profile / catalogue / quick replies me website link `https://inammobilestudio.pk/` laga dena.
- Contact number `0305-9906729`, email `inammobilestudio@gmail.com`, address D Point Plaza, Shop No. LG/06, Near Dinga Phatak, GT Road, Gujranwala, timings 1 PM – 11 PM wahi rahenge.

---

## Abhi kya chal raha hai
- **Brand name:** `inammobilestudio.pk` (title, header, login card, footer, app install icon name — sab me sirf yahi naam).
- **Live URL:** https://csoftwarelab-cpu.github.io/SHOP-LEDGER/
- **Abhi:** free link **`https://inammobilestudio.vercel.app/`** live hai (brand sirf `inammobilestudio.pk`), aur custom domain abhi remove kiya hua hai taake free link band na ho.
