# AqlPlus Supabase setup

This repository change prepares the database schema. It does not create a Supabase project or activate registration by itself.

## 1. Create the Supabase project

1. Sign in at https://supabase.com/dashboard.
2. Create a project named `AqlPlus`.
3. Save the database password privately; do not put it in GitHub.
4. In **Project Settings → API**, copy the **Project URL** and the **publishable/anon key**.

Never put the `service_role` or secret key in GitHub Pages, browser JavaScript, or the PULT executable. Those keys bypass Row Level Security.

## 2. Create the database

1. Open **SQL Editor → New query**.
2. Copy and run the complete SQL file:
   `supabase/migrations/202612070001_student_accounts.sql`
3. The trigger creates a profile automatically whenever a new Supabase Auth user registers.
4. Every profile receives:
   - a UUID primary key matching the Supabase Auth user ID;
   - a readable public ID such as `AQL-100001`;
   - registration date, email, display name, role, and account status.

## 3. Configure the first PULT administrator

1. Register your own account once through Supabase Auth (after the WEB registration form is connected).
2. In **Authentication → Users**, copy your user UUID.
3. In SQL Editor, run this statement after replacing the UUID:

```sql
update public.profiles
set role = 'admin'
where id = 'PASTE-YOUR-USER-UUID-HERE';
```

Do not assign the admin role through browser-side registration or public metadata.

## 4. Values needed to finish integration

Provide only:
- Supabase Project URL;
- Supabase publishable/anon key.

These are intended for client configuration, but database security must still be enforced by the RLS policies in the migration.

Do not send:
- database password;
- service_role key;
- secret API keys;
- personal login password.

## 5. Important implementation boundary

The migration prepares accounts and a safe purchase ledger. It does not yet implement payment-provider verification or private file delivery. Paid books must remain outside public GitHub Pages paths. A trusted server/payment webhook must verify payment before changing a purchase to `paid` and granting access.

PULT must authenticate as an administrator with Supabase Auth and read the user list under the admin RLS policy. Do not embed a service-role key in the EXE/APK.
