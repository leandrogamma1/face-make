## 2025-05-14 - Profile Caching Optimization
**Learning:** The `getMyProfile` function was being called on every protected page load (via `guard.js`), leading to at least one (and potentially more due to retries) redundant network requests to Supabase per navigation. Caching the profile in `sessionStorage` eliminates these RTTs for the duration of the browser session.
**Action:** Use `sessionStorage` to cache relatively static user data that is frequently accessed across different pages to improve navigation speed and reduce database load.
