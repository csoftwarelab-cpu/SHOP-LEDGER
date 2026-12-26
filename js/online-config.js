/* ============================================================
   inammobilestudio.pk — Online (Cloud) Config
   ------------------------------------------------------------
   ONLINE CHALANE KE LIYE:
   1) supabase.com par free project banayein (guide: ONLINE-SETUP.md)
   2) Supabase → Project Settings → API se yeh do cheezein copy karein:
        - Project URL       (jaise https://abcdefgh.supabase.co)
        - anon public key   (public key — browser me rakhna safe hai, RLS data protect karta hai)
   3) Neeche quotes ke andar paste karein aur file save karein.

   Dono khali chhodne par app pehle ki tarah OFFLINE / LOCAL mode me chalti hai.
   Zaroori: Yahan kabhi "service_role" secret key na lagayein — sirf "anon public" key.
   ============================================================ */
window.INAM_ONLINE = {
  supabaseUrl: 'https://inddtnecjhtwnnxwwkhd.supabase.co',
  supabaseAnonKey: 'sb_publishable_kzICE2K6d7E-7vs0sWlTxQ_BFOsGFqp',
  // Owner (admin) ka email — sirf yeh account hamesha login kar sakta hai aur
  // Staff Login Access se doosre accounts Allow / Block karta hai.
  // Agar owner ka email badlein to yahan aur supabase/schema.sql me bhi badlein.
  ownerEmail: 'csoftwarelab@gmail.com'
};
