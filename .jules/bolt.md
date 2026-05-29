## 2025-05-15 - Redundant Profile Fetches
**Learning:** The application architecture triggers `getMyProfile` multiple times during a single page load (e.g., once in `guard.js` and again in page-specific scripts like `dashboard.js`). Without caching, this results in redundant Supabase RTTs.
**Action:** Implement `sessionStorage` caching in `js/auth.js` to serve subsequent profile requests instantly within the same session.
