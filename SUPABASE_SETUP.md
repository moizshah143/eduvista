# Supabase setup for EDUVISTA 2.0

The student account flow uses Supabase Auth and the browser-safe publishable key.

## Already configured
- Supabase project: `xarulqxfxyytusctiski`
- Public API URL and publishable key are in `supabase-config.js`.
- Database tables: `profiles`, `lesson_progress`, and `quiz_results`.
- Row Level Security is enabled on all three tables.
- Policies restrict each student to their own profile, progress, and quiz records.
- A database trigger creates a profile when a new Auth user is created.

## One-time dashboard setting
In Supabase, open **Authentication → URL Configuration** and set:

- Site URL: `https://eduvista-pk.vercel.app`
- Additional Redirect URLs:
  - `https://eduvista-pk.vercel.app/**`
  - `http://localhost:3000/**` (only if using a local server on port 3000)

Email/password authentication is used. Hosted Supabase projects commonly require email confirmation; keep that enabled for student accounts. A student should verify their email before logging in if confirmation is required.

## Important security notes
- `supabase-config.js` contains only the project URL and a publishable browser key. Publishable keys are intended for public clients; database access is protected by RLS.
- Never add a `service_role` key, secret API key, database password, or personal access token to this repository or any browser code.
- Do not let a student choose their own admin role. If an admin area is added later, authorization must be managed with trusted server-side controls / app metadata and database policies, not editable profile fields.
- The lesson coding playground still saves code drafts in that browser's local storage. Completed lessons and quiz attempts are saved to Supabase when a student is signed in.
