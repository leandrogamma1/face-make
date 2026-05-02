## 2025-05-14 - Profile caching for reduced latency
**Learning:** Profile retrieval was happening on every page load via `getMyProfile` (often called multiple times through `guard.js` and `dashboard.js`), causing at least one extra RTT to Supabase per page navigation. Since profiles change rarely, this is a perfect candidate for session-scoped caching.
**Action:** Implemented `sessionStorage` caching for profiles in `js/auth.js`. Added cache invalidation on login, logout, and signup to ensure data consistency.
