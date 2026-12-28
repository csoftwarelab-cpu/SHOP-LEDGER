-- ============================================================
-- inammobilestudio.pk — Account Deletion (Google Play / Privacy Policy)
-- ------------------------------------------------------------
-- Run this ONCE in Supabase Dashboard → SQL Editor → New query → paste → Run.
-- It creates a secure database function that lets a logged-in user
-- permanently delete their own login account and cloud ledger data from
-- inside the app (Settings → Data Backup → Cloud Account → Delete Account).
-- ============================================================

create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  uid uuid := auth.uid();
  vemail text;
begin
  if uid is null then
    raise exception 'Not authenticated' using errcode = '42501';
  end if;

  select u.email into vemail from auth.users u where u.id = uid;

  -- Delete the user's cloud ledger (also cascade-deleted with the auth user).
  delete from public.ledgers where id = uid;

  -- Remove the user's access request record, if that table exists.
  if vemail is not null and to_regclass('public.access_requests') is not null then
    execute 'delete from public.access_requests where lower(email) = lower($1)' using vemail;
  end if;

  -- Permanently delete the login account. Related auth rows (sessions, identities) cascade.
  delete from auth.users where id = uid;
end;
$$;

-- Only signed-in users can call it, and it always acts on their own auth.uid().
revoke all on function public.delete_my_account() from public;
revoke all on function public.delete_my_account() from anon;
grant execute on function public.delete_my_account() to authenticated;

-- Verify (optional): run as the logged-in user from the app; from SQL Editor it will
-- return the "Not authenticated" error because SQL Editor has no auth.uid().
