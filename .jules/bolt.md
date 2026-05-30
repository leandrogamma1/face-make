## 2026-05-30 - Profile Caching in sessionStorage
**Learning:** High-frequency profile lookups (via `guard.js` on every protected page load) were causing redundant network RTTs to the Supabase `profiles` table. Caching the profile in `sessionStorage` significantly reduces TTI for subsequent page navigations within the same session.
**Action:** Use `sessionStorage` for relatively static user metadata that is required across multiple page loads in a Multi-Page Application (MPA) architecture. Always ensure cache invalidation on sign-in, sign-up, and sign-out.
