# Supabase setup for Preflight

Follow these steps once to connect your local app to a Supabase project.

## 1. Create a Supabase project

1. Go to [https://supabase.com/dashboard](https://supabase.com/dashboard) and sign in.
2. Click **New project**.
3. Choose an organization, name the project (e.g. `preflight`), set a database password, and pick a region close to you.
4. Wait for the project to finish provisioning (usually 1–2 minutes).

## 2. Find your project URL and anon key

1. In the Supabase dashboard, open your project.
2. Click **Project Settings** (gear icon in the left sidebar).
3. Click **API** under Configuration.
4. Copy these two values:
   - **Project URL** — looks like `https://abcdefghijklmnop.supabase.co`
   - **anon public** key under **Project API keys** — a long JWT string starting with `eyJ…`

> Use the **anon** key, not the **service_role** key. The service role key bypasses Row Level Security and must never be exposed in the browser.

## 3. Add environment variables locally

1. In the root of this repo, create a file named `.env.local` (it is gitignored).
2. Paste the following and replace the placeholders with your values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

3. Restart the Next.js dev server if it is already running (`npm run dev`).

## 4. Run the database migration

You need to apply the SQL in `supabase/migrations/20260703100000_initial_schema.sql` once.

**Option A — Supabase SQL Editor (simplest for first-time setup):**

1. In the dashboard, open **SQL Editor**.
2. Click **New query**.
3. Open `supabase/migrations/20260703100000_initial_schema.sql` in this repo, copy the entire file, and paste it into the editor.
4. Click **Run**. You should see “Success. No rows returned.”

**Option B — Supabase CLI:**

```bash
npm install -g supabase
supabase login
supabase link --project-ref your-project-ref
supabase db push
```

Your project ref is the subdomain in your Project URL (the part before `.supabase.co`).

## 5. Enable anonymous sign-in (required for “Continue as guest”)

1. In the dashboard, go to **Authentication** → **Providers**.
2. Scroll to **Anonymous sign-ins** (under Auth Providers / Advanced).
3. Turn it **on** and save.

Without this, the guest button on `/login` and `/signup` will fail.

## 6. Optional: disable email confirmation for local dev

By default Supabase may require email confirmation before sign-in works.

For faster local testing:

1. Go to **Authentication** → **Providers** → **Email**.
2. Turn off **Confirm email** (you can re-enable before production).

If confirmation stays on, new users must click the link in their email; the app redirects through `/auth/callback` after confirmation.

## 7. Verify it works

1. Run `npm run dev`.
2. Open [http://localhost:3000/login](http://localhost:3000/login).
3. Click **Continue as guest** — you should land on `/` with an anonymous session.
4. Or create an account at [http://localhost:3000/signup](http://localhost:3000/signup).

To confirm the schema in Supabase, open **Table Editor** — you should see `profiles`, `domains`, `questions`, `attempts`, and `user_domain_profiles`, with seven rows seeded in `domains`.

## Auth routes in this app

| Route | Purpose |
|-------|---------|
| `/login` | Email/password sign-in + guest |
| `/signup` | Email/password registration + guest |
| `/auth/callback` | OAuth/email confirmation redirect handler |

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `Invalid API key` | Double-check `.env.local` values; restart dev server |
| Guest sign-in fails | Enable anonymous sign-ins (step 5) |
| Tables missing | Re-run the migration SQL (step 4) |
| Sign-up succeeds but can’t sign in | Disable email confirmation for dev, or confirm via email link |
