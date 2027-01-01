# Anjalee Udawatte, law office website

## Local setup
Node 20.9+. `npm install`, copy `.env.example` to `.env.local`, `npm run dev`.
Checks: `npm run typecheck`, `npm run build`.

## Supabase and administrator (needed from stage 3)
1. Create a project; run `supabase/migrations/0001_init.sql` in the SQL editor (or `supabase db push`).
2. In Authentication settings, turn off new user sign-ups.
3. Create Anjalee's user in the dashboard, then: `insert into public.admins (user_id) values ('<user uuid>');`
4. Test: signed out, you cannot read drafts or write anything.

The media bucket is public: anyone with a file's URL can open it. Never upload client documents.

## Deployment (not done yet)
Import the repository into Vercel and add the variables. Set `SITE_APPROVED=true` only after content and legal approval.

## Stages
1. Design system, homepage, database and RLS (this one)
2. Remaining public pages, privacy and disclaimer drafts
3. Admin sign-in and article editor
4. Search UI, contact form with spam protection
5. QA, SEO, backups, launch
